const express = require('express');
const mongoose = require('mongoose');
const Media = require('../models/Media');
const Gallery = require('../models/Gallery');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { getGfsBucket } = require('../db');

const router = express.Router();
router.use(protect);

// POST /api/media/upload — Upload multiple files to a gallery
router.post('/upload', upload.array('files', 20), async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ error: 'No files uploaded.' });
        }

        const { galleryId, captions } = req.body;
        if (!galleryId) {
            return res.status(400).json({ error: 'Gallery ID is required.' });
        }

        // Verify gallery ownership
        const gallery = await Gallery.findOne({ _id: galleryId, owner: req.user._id });
        if (!gallery) {
            return res.status(404).json({ error: 'Gallery not found.' });
        }

        const captionArray = captions ? JSON.parse(captions) : [];

        // Save media metadata for each uploaded file
        const savedMedia = await Promise.all(req.files.map(async (file, index) => {
            const isImage = file.mimetype.startsWith('image/');
            const mediaDoc = await Media.create({
                originalName: file.originalname,
                filename: file.filename,
                fileId: file.id,
                mimetype: file.mimetype,
                size: file.size,
                type: isImage ? 'image' : 'video',
                gallery: galleryId,
                owner: req.user._id,
                caption: captionArray[index] || '',
                url: `/api/media/file/${file.id}`
            });
            return mediaDoc;
        }));

        // Update gallery cover image (first image) and media count
        await Gallery.findByIdAndUpdate(galleryId, {
            $inc: { mediaCount: req.files.length },
            $set: gallery.coverImage ? {} : { coverImage: `/api/media/file/${req.files[0].id}` }
        });

        res.status(201).json({
            message: `${req.files.length} file(s) uploaded successfully!`,
            media: savedMedia
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Upload failed. Please try again.' });
    }
});

// GET /api/media/gallery/:galleryId — Get paginated media for a gallery
router.get('/gallery/:galleryId', async (req, res) => {
    try {
        const { page = 1, limit = 20 } = req.query;

        // Verify access
        const gallery = await Gallery.findOne({ _id: req.params.galleryId, owner: req.user._id });
        if (!gallery) return res.status(404).json({ error: 'Gallery not found.' });

        const options = {
            page: parseInt(page),
            limit: parseInt(limit),
            sort: { createdAt: -1 }
        };

        const result = await Media.paginate({ gallery: req.params.galleryId }, options);

        res.json({
            media: result.docs,
            currentPage: result.page,
            totalPages: result.totalPages,
            totalMedia: result.totalDocs,
            hasNextPage: result.hasNextPage
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch media.' });
    }
});

// GET /api/media/file/:fileId — Stream file from GridFS
router.get('/file/:fileId', async (req, res) => {
    try {
        const bucket = getGfsBucket();
        if (!bucket) return res.status(500).json({ error: 'Storage not initialized.' });

        let fileId;
        try {
            fileId = new mongoose.Types.ObjectId(req.params.fileId);
        } catch {
            return res.status(400).json({ error: 'Invalid file ID.' });
        }

        // Find file metadata
        const files = await bucket.find({ _id: fileId }).toArray();
        if (!files || files.length === 0) {
            return res.status(404).json({ error: 'File not found.' });
        }

        const file = files[0];
        res.set('Content-Type', file.contentType || 'application/octet-stream');
        res.set('Content-Length', file.length);
        res.set('Cache-Control', 'public, max-age=31536000');

        // Handle range requests for video streaming
        const range = req.headers.range;
        if (range && file.contentType?.startsWith('video/')) {
            const parts = range.replace(/bytes=/, '').split('-');
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : file.length - 1;
            const chunkSize = (end - start) + 1;

            res.status(206);
            res.set('Content-Range', `bytes ${start}-${end}/${file.length}`);
            res.set('Content-Length', chunkSize);
            res.set('Accept-Ranges', 'bytes');

            const downloadStream = bucket.openDownloadStream(fileId, { start, end: end + 1 });
            downloadStream.pipe(res);
        } else {
            const downloadStream = bucket.openDownloadStream(fileId);
            downloadStream.pipe(res);
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to stream file.' });
    }
});

// DELETE /api/media/:id — Delete single media item
router.delete('/:id', async (req, res) => {
    try {
        const media = await Media.findOne({ _id: req.params.id, owner: req.user._id });
        if (!media) return res.status(404).json({ error: 'Media not found.' });

        // Delete from GridFS
        const bucket = getGfsBucket();
        if (bucket) {
            try {
                await bucket.delete(media.fileId);
            } catch (err) {
                console.error('GridFS delete error:', err.message);
            }
        }

        // Delete media document
        await media.deleteOne();

        // Decrement gallery count
        await Gallery.findByIdAndUpdate(media.gallery, { $inc: { mediaCount: -1 } });

        res.json({ message: 'Media deleted successfully.' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete media.' });
    }
});

module.exports = router;