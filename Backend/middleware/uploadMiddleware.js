const multer = require('multer');
const { GridFsStorage } = require('multer-gridfs-storage');
const path = require('path');
const crypto = require('crypto');

const ALLOWED_MIME_TYPES = [
    'image/jpeg', 'image/png', 'image/webp', 'image/gif',
    'video/mp4', 'video/mov', 'video/avi', 'video/quicktime', 'video/webm'
];

const storage = new GridFsStorage({
    url: process.env.MONGO_URI,
    options: { useNewUrlParser: true, useUnifiedTopology: true },
    file: (req, file) => {
        return new Promise((resolve, reject) => {
            // Validate file type
            if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
                return reject(new Error(`File type ${file.mimetype} is not allowed`));
            }

            // Generate unique filename
            crypto.randomBytes(16, (err, buf) => {
                if (err) return reject(err);
                const uniqueName = buf.toString('hex') + path.extname(file.originalname);
                resolve({
                    filename: uniqueName,
                    bucketName: 'uploads',
                    metadata: {
                        originalName: file.originalname,
                        ownerId: req.user?._id,
                        galleryId: req.body.galleryId,
                        mimetype: file.mimetype
                    }
                });
            });
        });
    }
});

const fileFilter = (req, file, cb) => {
    if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error(`Invalid file type. Allowed: JPG, PNG, WebP, GIF, MP4, MOV, AVI`), false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: parseInt(process.env.MAX_FILE_SIZE) || 52428800, // 50MB
        files: 20 // max 20 files at once
    }
});

module.exports = upload;