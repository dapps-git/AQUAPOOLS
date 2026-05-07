const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  brand: { type: String, required: true },
  badge: { 
    type: String, 
    enum: ['None', 'Best Seller', 'New Arrival', 'Trending', 'BEST SELLER', 'NEW ARRIVAL', 'TRENDING', 'NO BADGE'],
    default: 'None' 
  },
  images: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);
