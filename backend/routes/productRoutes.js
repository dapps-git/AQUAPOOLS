const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { upload, convertToWebp } = require('../middleware/uploadMiddleware');

// Create with up to 3 images
router.post('/', upload.array('images', 3), convertToWebp, productController.createProduct);

// Get all / Get single
router.get('/', productController.getProducts);
router.get('/:id', productController.getProductById);

// Update with optional new images
router.put('/:id', upload.array('images', 3), convertToWebp, productController.updateProduct);

// Delete
router.delete('/:id', productController.deleteProduct);

module.exports = router;
