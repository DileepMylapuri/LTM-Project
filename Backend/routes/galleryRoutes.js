const express = require('express');
const Gallery = require('../models/Gallery');
const Media = require('../models/Media');
const { protect } = require('../middleware/authMiddleware');
const { getGfsBucket } = require('../db');

const router = express.Router();

// All gallery routes are protected
router.use(protect);

// GET /api/galleries — Get all galleries for logged-in user
router.get('/', async (req, res) => {
    try {
        const { category, sort = 'newest' } = req.query;
        const query = { owner: req.user._id };
        if (category && category !== 'All') query.category = category;

        const sortOption = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };

        const galleries = await Gallery.find(query).sort(sortOption);

        // For each gallery, get first 4 media items as preview
        const galleriesWithPreview = await Promise.all(galleries.map(async (gallery) => {
            const preview = await Media.find({ gallery: gallery._id }).limit(4).select('url type');
            return { ...gallery.toObject(), preview };
        }));

        res.json({ galleries: galleriesWithPreview, total: galleries.length });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch galleries.' });
    }
});

// POST /api/galleries — Create new gallery
router.post('/', async (req, res) => {
    try {
        const { name, description, category, isPublic, tags } = req.body;

        if (!name || !category) {
            return res.status(400).json({ error: 'Gallery name and category are required.' });
        }

        const gallery = await Gallery.create({
            name, description, category,
            isPublic: isPublic || false,
            tags: tags || [],
            owner: req.user._id
        });

        res.status(201).json({ message: 'Gallery created successfully!', gallery });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: error.message });
        }
        res.status(500).json({ error: 'Failed to create gallery.' });
    }
});

// GET /api/galleries/:id — Get single gallery
router.get('/:id', async (req, res) => {
    try {
        const gallery = await Gallery.findOne({ _id: req.params.id, owner: req.user._id });
        if (!gallery) {
            return res.status(404).json({ error: 'Gallery not found.' });
        }
        res.json({ gallery });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch gallery.' });
    }
});

// PUT /api/galleries/:id — Update gallery
router.put('/:id', async (req, res) => {
    try {
        const { name, description, isPublic } = req.body;
        const gallery = await Gallery.findOneAndUpdate(
            { _id: req.params.id, owner: req.user._id },
            { name, description, isPublic },
            { new: true, runValidators: true }
        );
        if (!gallery) return res.status(404).json({ error: 'Gallery not found.' });
        res.json({ message: 'Gallery updated!', gallery });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update gallery.' });
    }
});

// DELETE /api/galleries/:id — Delete gallery + all its media
router.delete('/:id', async (req, res) => {
    try {
        const gallery = await Gallery.findOne({ _id: req.params.id, owner: req.user._id });
        if (!gallery) return res.status(404).json({ error: 'Gallery not found.' });

        // Get all media in this gallery
        const mediaItems = await Media.find({ gallery: gallery._id });

        // Delete each file from GridFS
        const bucket = getGfsBucket();
        if (bucket) {
            for (const item of mediaItems) {
                try {
                    await bucket.delete(item.fileId);
                } catch (err) {
                    console.error('GridFS delete error:', err.message);
                }
            }
        }

        // Delete all media documents
        await Media.deleteMany({ gallery: gallery._id });

        // Delete gallery document
        await gallery.deleteOne();

        res.json({ message: 'Gallery and all its media deleted successfully.' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete gallery.' });
    }
});

module.exports = router;