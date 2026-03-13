// src/routes/merchant.js
const router   = require('express').Router();
const authMiddleware = require('../middleware/auth');

// All merchant routes require login
router.use(authMiddleware);

// GET /api/merchant/dashboard
router.get('/dashboard', (req, res) => {
  // Replace with real DB queries per req.user.id
  res.json({
    accountId:     req.user.id,
    creditBalance: 42500,
    shipmentCount: 284,
    pendingCount:  7,
    recentAWBs:    ['OGE2400891234', 'OGE2400887765', 'OGE2400882001', 'OGE2400875500'],
    invoices: [
      { id: 'INV-2026-0314', amount: 18400, date: '14 Mar 2026', status: 'Due' },
      { id: 'INV-2026-0228', amount: 22100, date: '28 Feb 2026', status: 'Paid' },
    ],
  });
});

// GET /api/merchant/shipments
router.get('/shipments', (req, res) => {
  // Replace with: SELECT * FROM shipments WHERE merchant_id = req.user.id ORDER BY created_at DESC
  res.json({ shipments: [], total: 0 });
});

// POST /api/merchant/fcm-token — save push notification token
router.post('/fcm-token', (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(400).json({ error: 'Token required' });
  // Save to DB: UPDATE merchants SET fcm_token = ? WHERE id = ?
  console.log(`FCM token saved for ${req.user.id}: ${token}`);
  res.json({ success: true });
});

module.exports = router;
