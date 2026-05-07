const Product = require('../models/Product');

// Create Product
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, category, brand, badge, images } = req.body;

    // Parse images (might come as JSON string from FormData)
    let parsedImages = images;
    if (typeof images === 'string') {
      try { parsedImages = JSON.parse(images); } catch { parsedImages = [images]; }
    }

    const newProduct = new Product({
      name,
      description,
      price: parseFloat(price),
      category,
      brand,
      badge: badge || 'None',
      images: parsedImages || []
    });

    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (error) {
    console.error('❌ Create Product Error:', error.message);
    res.status(400).json({ message: error.message });
  }
};

// Get All Products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Product
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Product
exports.updateProduct = async (req, res) => {
  try {
    const updates = { ...req.body };

    // If new images were uploaded, use them. Otherwise keep existing.
    if (req.body.images && Array.isArray(req.body.images)) {
      updates.images = req.body.images;
    } else if (typeof req.body.images === 'string') {
      try { updates.images = JSON.parse(req.body.images); } catch { /* keep as is */ }
    }

    if (updates.price) updates.price = parseFloat(updates.price);

    const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (error) {
    console.error('❌ Update Product Error:', error.message);
    res.status(400).json({ message: error.message });
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
