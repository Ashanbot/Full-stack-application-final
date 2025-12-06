const AWS = require('aws-sdk');

// Validate AWS environment variables
if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY || !process.env.AWS_S3_BUCKET) {
  console.error('❌ Missing AWS configuration:');
  console.error('- AWS_ACCESS_KEY_ID:', process.env.AWS_ACCESS_KEY_ID ? 'Set' : 'Missing');
  console.error('- AWS_SECRET_ACCESS_KEY:', process.env.AWS_SECRET_ACCESS_KEY ? 'Set' : 'Missing');
  console.error('- AWS_S3_BUCKET:', process.env.AWS_S3_BUCKET ? 'Set' : 'Missing');
} else {
  console.log('✅ AWS configuration loaded:');
  console.log('- Bucket:', process.env.AWS_S3_BUCKET);
  console.log('- Region: us-east-1');
}

// Configure AWS
AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: 'us-east-1'
});

const s3 = new AWS.S3();

// Test S3 connection
const testS3Connection = async () => {
  try {
    await s3.headBucket({ Bucket: process.env.AWS_S3_BUCKET }).promise();
    console.log('✅ S3 bucket connection successful');
  } catch (error) {
    console.error('❌ S3 bucket connection failed:', error.message);
  }
};

// Run test on startup
if (process.env.AWS_S3_BUCKET) {
  testS3Connection();
}

module.exports = { s3, AWS };