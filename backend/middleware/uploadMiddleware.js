const multer = require('multer');
const sharp = require('sharp');
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const dotenv = require('dotenv');

dotenv.config();

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { files: 3 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only images are allowed!'), false);
  }
});

const convertToWebp = async (req, res, next) => {
  // No files? Skip to next (allow text-only updates)
  if (!req.files || req.files.length === 0) return next();

  if (req.files.length > 3) {
    return res.status(400).json({ message: 'Maximum 3 images allowed.' });
  }

  req.body.images = [];

  try {
    for (let i = 0; i < req.files.length; i++) {
      const file = req.files[i];
      const filename = `product-${Date.now()}-${i}.webp`;

      // Convert to WebP
      const buffer = await sharp(file.buffer)
        .resize({ width: 1200, withoutEnlargement: true })
        .toFormat('webp')
        .webp({ quality: 82 })
        .toBuffer();

      // Upload to S3 WITHOUT ACL (use bucket policy instead)
      const command = new PutObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: `products/${filename}`,
        Body: buffer,
        ContentType: 'image/webp',
      });

      await s3.send(command);
      console.log(`✅ Uploaded: products/${filename}`);

      const s3Url = `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/products/${filename}`;
      req.body.images.push(s3Url);
    }

    next();
  } catch (error) {
    console.error('❌ S3 Upload Error:', error.message);
    res.status(500).json({ message: 'Image upload failed', error: error.message });
  }
};

module.exports = { upload, convertToWebp };
