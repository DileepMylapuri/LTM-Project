const mongoose = require('mongoose');
const { GridFSBucket } = require('mongodb');

let gfsBucket;

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);

        // Initialize GridFS bucket after connection
        gfsBucket = new GridFSBucket(conn.connection.db, {
            bucketName: 'uploads'
        });

        console.log('✅ GridFS Bucket initialized');
        return conn;
    } catch (error) {
        console.error(`❌ MongoDB Error: ${error.message}`);
        process.exit(1);
    }
};

const getGfsBucket = () => gfsBucket;

module.exports = { connectDB, getGfsBucket };