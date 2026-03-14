const express = require('express');
const User = require('../models/User');
const Gallery = require('../models/Gallery');
const Media = require('../models/Media');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();
router.use(protect);

// GET /api/user/profile — Get full profile with stats
router.get('/profile', async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        // Get stats
        const totalGalleries = await Gallery.countDocuments({ owner: req.user._id });
        const totalMedia = await Media.countDocuments({ owner: req.user._id });
        const totalImages = await Media.countDocuments({ owner: req.user._id, type: 'image' });
        const totalVideos = await Media.countDocuments({ owner: req.user._id, type: 'video' });

        // Category breakdown
        const categoryData = await Gallery.aggregate([
            { $match: { owner: req.user._id } },
            { $group: { _id: '$category', count: { $sum: 1 } } }
        ]);

        // Total storage used
        const storageData = await Media.aggregate([
            { $match: { owner: req.user._id } },
            { $group: { _id: null, total: { $sum: '$size' } } }
        ]);
        const storageBytes = storageData[0]?.total || 0;

        // Last upload date
        const lastMedia = await Media.findOne({ owner: req.user._id }).sort({ createdAt: -1 });

        res.json({
            user,
            stats: {
                totalGalleries,
                totalMedia,
                totalImages,
                totalVideos,
                storageUsed: formatBytes(storageBytes),
                lastUpload: lastMedia?.createdAt || null,
                categoryBreakdown: categoryData.map(c => ({ category: c._id, count: c.count }))
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch profile.' });
    }
});

// PUT /api/user/profile — Update profile
router.put('/profile', async (req, res) => {
    try {
        const { name, partnerName, weddingDate, bio } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user._id,
            { name, partnerName, weddingDate, bio },
            { new: true, runValidators: true }
        );

        res.json({ message: 'Profile updated successfully!', user });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update profile.' });
    }
});

function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

module.exports = router;