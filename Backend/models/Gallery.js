const mongoose = require('mongoose');

const CATEGORIES = [
    'Wedding Ceremony',
    'Wedding Reception',
    'Family Photos',
    'Friends',
    'Honeymoon',
    'Pre-Wedding',
    'Engagement',
    'Getting Ready',
    'Venue & Decor',
    'Other'
];

const gallerySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Gallery name is required'],
        trim: true,
        maxlength: [100, 'Gallery name cannot exceed 100 characters']
    },
    description: {
        type: String,
        trim: true,
        maxlength: [500, 'Description cannot exceed 500 characters'],
        default: ''
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: CATEGORIES
    },
    coverImage: {
        type: String,
        default: ''
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    mediaCount: {
        type: Number,
        default: 0
    },
    isPublic: {
        type: Boolean,
        default: false
    },
    tags: [String]
}, {
    timestamps: true
});

gallerySchema.index({ owner: 1, createdAt: -1 });
gallerySchema.index({ category: 1 });

module.exports = mongoose.model('Gallery', gallerySchema);
module.exports.CATEGORIES = CATEGORIES;