import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  code: { type: String, unique: true, index: true },
  amount: Number,
  purchaser: String, // email del comprador
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantity: Number,
    unitPrice: Number,
    subtotal: Number
  }]
}, { timestamps: true });

export default mongoose.model('Ticket', ticketSchema);
