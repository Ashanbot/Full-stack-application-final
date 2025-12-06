const multer = require('multer');
const { s3 } = require('../config/aws');
const { v4: uuidv4 } = require('uuid');

// Configure multer for memory storage
const storage = multer.memoryStorage();

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Function to upload to S3
const uploadToS3 = async (file) => {
  try {
    console.log('📤 Starting S3 upload...');
    console.log('File details:', {
      originalname: file.originalname,
      mimetype: file.mimetype,
      size: file.size
    });
    
    const key = `users/${uuidv4()}-${file.originalname}`;
    console.log('Generated S3 key:', key);
    
    const params = {
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype
    };
    
    console.log('S3 upload params:', {
      Bucket: params.Bucket,
      Key: params.Key,
      ContentType: params.ContentType,
      BufferSize: params.Body?.length
    });

    const result = await s3.upload(params).promise();
    console.log('✅ S3 upload successful:', result.Location);
    
    return {
      url: result.Location,
      key: result.Key
    };
  } catch (error) {
    console.error('❌ S3 upload failed:', error);
    throw new Error(`S3 upload failed: ${error.message}`);
  }
};

module.exports = { upload, uploadToS3 };