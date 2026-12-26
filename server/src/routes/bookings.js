import { Router } from 'express';
import Booking from '../models/Booking.js';
import { requireAdminKey } from '../middleware/adminKey.js';

const router = Router();
const allowedTripTypes = ['One way', 'Round trip', 'Local / hourly', 'Multi-day tour'];
const allowedBusTypes = ['44 Seater Bus', '55 Seater Bus', 'Need recommendation'];

router.post('/', async (req, res, next) => {
  try {
    const body = req.body || {};
    const required = ['name', 'phone', 'tripType', 'from', 'to', 'travelDate', 'busType', 'passengers'];
    const missing = required.filter((key) => body[key] === undefined || body[key] === null || String(body[key]).trim() === '');
    if (missing.length) return res.status(400).json({ message: `Please complete: ${missing.join(', ')}.` });
    if (!allowedTripTypes.includes(body.tripType)) return res.status(400).json({ message: 'Choose a valid trip type.' });
    if (!allowedBusTypes.includes(body.busType)) return res.status(400).json({ message: 'Choose a valid bus type.' });
    if (!/^\+?[0-9\s()-]{8,20}$/.test(String(body.phone))) return res.status(400).json({ message: 'Enter a valid phone number.' });
    const date = new Date(body.travelDate);
    if (Number.isNaN(date.getTime())) return res.status(400).json({ message: 'Choose a valid travel date.' });
    const passengers = Number(body.passengers);
    if (!Number.isInteger(passengers) || passengers < 1 || passengers > 100) return res.status(400).json({ message: 'Passenger count must be between 1 and 100.' });
    const reference = `SAT-${Date.now().toString(36).toUpperCase()}`;
    const booking = await Booking.create({
      reference, name: body.name, phone: body.phone, email: body.email || '', tripType: body.tripType,
      from: body.from, to: body.to, travelDate: date, returnDate: body.returnDate || undefined,
      busType: body.busType, passengers, pickupTime: body.pickupTime || '', notes: body.notes || ''
    });
    res.status(201).json({ message: 'Your booking enquiry has been received. The team will contact you to confirm availability and price.', reference: booking.reference });
  } catch (error) { next(error); }
});

router.get('/', requireAdminKey, async (req, res, next) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 }).limit(300).lean();
    res.json({ bookings });
  } catch (error) { next(error); }
});

router.patch('/:id/status', requireAdminKey, async (req, res, next) => {
  try {
    const statuses = ['New', 'Contacted', 'Quote sent', 'Confirmed', 'Cancelled'];
    if (!statuses.includes(req.body.status)) return res.status(400).json({ message: 'Invalid status.' });
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!booking) return res.status(404).json({ message: 'Booking not found.' });
    res.json({ booking });
  } catch (error) { next(error); }
});

export default router;
