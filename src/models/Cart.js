import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  qty: { type: Number, default: 1, min: 1 }
}, { _id: false });

const cartSchema = new mongoose.Schema({
  items: { type: [cartItemSchema], default: [] }
}, { timestamps: true });

export default mongoose.model('Cart', cartSchema);
