// src/routes/quote.js
const router = require('express').Router();

const RATES = {
  air:  { base: 85,  min: 250 },
  road: { base: 32,  min: 120 },
  nfo:  { base: 130, min: 350 },
  intl: { base: 450, min: 800 },
  cold: { base: 145, min: 400 },
  dg:   { base: 180, min: 500 },
};

const CARGO_MULT = {
  general: 1.0, pharma: 1.35, hazmat: 1.60, perishable: 1.25, fragile: 1.20,
};

// ── POST /api/quote ────────────────────────────────────────────────────────
router.post('/', (req, res) => {
  const { from, to, weight, length, width, height, cargoType = 'general' } = req.body;
  if (!from || !to || !weight) {
    return res.status(400).json({ error: 'from, to and weight are required' });
  }

  const actual   = parseFloat(weight);
  const volWt    = (length && width && height) ? (length * width * height) / 5000 : 0;
  const chargeable = Math.max(actual, volWt);
  const mult     = CARGO_MULT[cargoType] || 1;
  const isIntl   = /uk|usa|uae|london|dubai|singapore|australia|germany|japan|canada/i.test(to);

  const services = Object.entries(RATES)
    .filter(([key]) => isIntl ? key !== 'road' : key !== 'intl')
    .map(([key, r]) => ({
      key,
      price: Math.round(r.base * chargeable * mult + r.min),
    }));

  res.json({
    from, to,
    actualWeight:    actual,
    volWeight:       +volWt.toFixed(2),
    chargeableWeight: +chargeable.toFixed(2),
    cargoType,
    services,
  });
});

module.exports = router;
