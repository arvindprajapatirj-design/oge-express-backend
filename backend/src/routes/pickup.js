// src/routes/pickup.js
const router = require('express').Router();
const { body, validationResult } = require('express-validator');

// ── POST /api/pickup ───────────────────────────────────────────────────────
router.post('/',
  body('name').notEmpty(),
  body('phone').notEmpty(),
  body('address').notEmpty(),
  body('city').notEmpty(),
  body('service').notEmpty(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const {
      name, phone, address, city, destCity,
      service, weight, pieces, notes,
      pickupDate, timeSlot,
    } = req.body;

    // Generate booking reference
    const ref = 'PU' + Date.now().toString().slice(-8);

    // ── Replace with your real DB insert ────────────────────────────────────
    // await db.query('INSERT INTO pickups SET ?', { ref, name, phone, address, city, ... });

    // ── Send confirmation SMS / WhatsApp (optional) ──────────────────────
    // await sendSMS(phone, `OG Express: Pickup confirmed. Ref: ${ref}. Date: ${pickupDate} ${timeSlot}`);

    res.status(201).json({
      success: true,
      bookingRef: ref,
      message: 'Pickup confirmed. Our team will contact you within 2 hours.',
      details: { name, phone, address, city, destCity, service, weight, pieces, pickupDate, timeSlot },
    });
  }
);

module.exports = router;
