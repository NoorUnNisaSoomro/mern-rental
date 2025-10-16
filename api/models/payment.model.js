// models/payment.model.js
import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    listingRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Listing', required: true },
    tenantRef: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    landlordRef: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
    dueDate: { type: Date, required: true },
    paidAt: { type: Date },
  },
  { timestamps: true }
);

const Payment = mongoose.model('Payment', paymentSchema);
export default Payment;
