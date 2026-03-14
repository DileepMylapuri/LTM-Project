const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const mediaSchema = new mongoose.Schema({
    originalName: {
        type: String,
        required: true
    },
    filename: {
        type: String,
        required: true
    },
    fileId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    mimetype: {
        type: String,
        required: true
    },
    size: {
        type: Number,
        required: true
    },
    type: {
        type: String,
        enum: ['image', 'video'],
        required: true
    },
    gallery: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Gallery',
        required: true
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    caption: {
        type: String,
        default: '',
        maxlength: [200, 'Caption cannot exceed 200 characters']
    },
    url: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

mediaSchema.index({ gallery: 1, createdAt: -1 });
mediaSchema.index({ owner: 1 });
mediaSchema.plugin(mongoosePaginate);

module.exports = mongoose.model('Media', mediaSchema);