// src/routes/auth.js
const router  = require('express').Router();
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');

// ── POST /api/auth/login ───────────────────────────────────────────────────
router.post('/login',
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;

    // ── Replace this with your real DB lookup ──────────────────────────────
    // Example: const user = await db.query('SELECT * FROM merchants WHERE email = ?', [email]);
    const DEMO_USER = {
      id: 'MER-LUP-0042',
      email: 'merchant@ogexpress.co.in',
      // bcrypt hash of 'OGE@2024' — regenerate with bcrypt.hashSync('yourpassword', 10)
      passwordHash: '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LPZf9FZc78W',
      name: 'Lupin Pharmaceuticals',
      accountId: 'MER-LUP-0042',
      creditBalance: 42500,
      shipmentCount: 284,
      pendingCount: 7,
    };

    if (email !== DEMO_USER.email) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const valid = await bcrypt.compare(password, DEMO_USER.passwordHash);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
      { id: DEMO_USER.id, email: DEMO_USER.email, role: 'merchant' },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({
      token,
      user: {
        name:          DEMO_USER.name,
        email:         DEMO_USER.email,
        accountId:     DEMO_USER.accountId,
        creditBalance: DEMO_USER.creditBalance,
        shipmentCount: DEMO_USER.shipmentCount,
        pendingCount:  DEMO_USER.pendingCount,
        recentAWBs:    ['OGE2400891234', 'OGE2400887765', 'OGE2400882001', 'OGE2400875500'],
      },
    });
  }
);

// ── POST /api/auth/refresh ─────────────────────────────────────────────────
router.post('/refresh', (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(400).json({ error: 'Token required' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, { ignoreExpiration: true });
    const newToken = jwt.sign(
      { id: decoded.id, email: decoded.email, role: decoded.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.json({ token: newToken });
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
});

module.exports = router;
