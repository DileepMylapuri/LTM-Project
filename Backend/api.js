const express = require('express');
const router = express.Router();

const authRoutes = require('./routes/authRoutes');
const galleryRoutes = require('./routes/galleryRoutes');
const mediaRoutes = require('./routes/mediaRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Mount all routes
router.use('/auth', authRoutes);
router.use('/galleries', galleryRoutes);
router.use('/media', mediaRoutes);
router.use('/user', userRoutes);
router.use('/admin', adminRoutes);

module.exports = router;