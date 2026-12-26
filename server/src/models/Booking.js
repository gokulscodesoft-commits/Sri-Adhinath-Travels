import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  reference: { type: String, unique: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  phone: { type: String, required: true, trim: true, maxlength: 20 },
  email: { type: String, trim: true, lowercase: true, maxlength: 120 },
  tripType: { type: String, enum: ['One way', 'Round trip', 'Local / hourly', 'Multi-day tour'], required: true },
  from: { type: String, required: true, trim: true, maxlength: 150 },
  to: { type: String, required: true, trim: true, maxlength: 150 },
  travelDate: { type: Date, required: true },
  returnDate: { type: Date },
  busType: { type: String, enum: ['44 Seater Bus', '55 Seater Bus', 'Need recommendation'], required: true },
  passengers: { type: Number, required: true, min: 1, max: 100 },
  pickupTime: { type: String, trim: true, maxlength: 20 },
  notes: { type: String, trim: true, maxlength: 1000 },
  status: { type: String, enum: ['New', 'Contacted', 'Quote sent', 'Confirmed', 'Cancelled'], default: 'New' }
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);
