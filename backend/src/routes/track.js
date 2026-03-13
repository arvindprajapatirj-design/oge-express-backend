// src/routes/track.js
const router = require('express').Router();

// ── Mock data — replace each function with your real DB query ──────────────
const SHIPMENTS = {
  OGE2400891234: {
    awb: 'OGE2400891234', status: 'Delivered',
    service: 'Domestic Air Freight',
    origin: 'Mumbai', originCode: 'BOM',
    destination: 'Delhi', destCode: 'DEL',
    weight: '4.5 kg', pieces: '2 Pcs',
    booked: '12 Mar 2026', eta: '13 Mar 2026',
    reference: 'LUP-2024-8821',
    events: [
      { status: 'Delivered to Consignee', location: 'Connaught Place, Delhi', timestamp: '13 Mar 2026 · 11:42 AM', isDone: true, isActive: false },
      { status: 'Out for Delivery', location: 'Delhi South Hub, DEL', timestamp: '13 Mar 2026 · 8:15 AM', isDone: true, isActive: false },
      { status: 'Arrived at Destination Hub', location: 'Delhi Airport Hub', timestamp: '13 Mar 2026 · 5:50 AM', isDone: true, isActive: false },
      { status: 'Departed Origin Airport', location: 'CSIA Mumbai — AI 0884', timestamp: '12 Mar 2026 · 11:20 PM', isDone: true, isActive: false },
      { status: 'Shipment Picked Up', location: 'Andheri East, Mumbai', timestamp: '12 Mar 2026 · 3:00 PM', isDone: true, isActive: false },
    ],
  },
  OGE2400887765: {
    awb: 'OGE2400887765', status: 'In Transit',
    service: 'Road Freight',
    origin: 'Bangalore', originCode: 'BLR',
    destination: 'Chennai', destCode: 'MAA',
    weight: '22 kg', pieces: '1 Pc',
    booked: '13 Mar 2026', eta: '15 Mar 2026',
    reference: 'APT-2024-4412',
    events: [
      { status: 'In Transit — On Road', location: 'En Route via NH 48', timestamp: '14 Mar 2026 · 9:00 AM', isDone: false, isActive: true },
      { status: 'Departed Bangalore Hub', location: 'Whitefield Hub, BLR', timestamp: '13 Mar 2026 · 8:00 PM', isDone: true, isActive: false },
      { status: 'Shipment Picked Up', location: 'Electronic City, Bangalore', timestamp: '13 Mar 2026 · 2:30 PM', isDone: true, isActive: false },
    ],
  },
};

// ── GET /api/track/:awb ────────────────────────────────────────────────────
router.get('/:awb', async (req, res) => {
  const awb = req.params.awb.trim().toUpperCase();

  // Replace with real DB query:
  // const shipment = await db.query('SELECT * FROM shipments WHERE awb = ?', [awb]);
  const shipment = SHIPMENTS[awb];

  if (!shipment) {
    return res.status(404).json({ error: 'AWB not found', awb });
  }
  res.json(shipment);
});

// ── POST /api/track/bulk ───────────────────────────────────────────────────
router.post('/bulk', async (req, res) => {
  const { awbs } = req.body;
  if (!Array.isArray(awbs) || awbs.length === 0) {
    return res.status(400).json({ error: 'Provide an array of AWB numbers' });
  }
  const limited = awbs.slice(0, 30);
  const results = limited.map(awb => ({
    awb: awb.toUpperCase(),
    data: SHIPMENTS[awb.toUpperCase()] || null,
    found: !!SHIPMENTS[awb.toUpperCase()],
  }));
  res.json({ count: results.length, results });
});

module.exports = router;
