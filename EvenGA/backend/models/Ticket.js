import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'paid', 'validated'], default: 'pending' },
  qrCode: String,
  paymentMethod: { type: String, enum: ['airtel', 'mobicash'] },
  commission: Number,
}, { timestamps: true });

export default mongoose.model('Ticket', ticketSchema);