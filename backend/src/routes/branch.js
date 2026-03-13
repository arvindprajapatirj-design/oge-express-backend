// src/routes/branch.js
const router = require('express').Router();

const BRANCHES = [
  { id: 'mum1', name: 'Mumbai — Head Office', address: '#13, Roy Apartments, Sahar Road, Andheri East – 400099', city: 'Mumbai', phone: '+91 83697 12703', zone: 'West', pincode: '400099' },
  { id: 'mum2', name: 'Mumbai — Corporate Office', address: '#2, A1 Vidyadani CHS, Om Nagar, Sahar Pipeline Road – 400099', city: 'Mumbai', phone: '+91 97680 62723', zone: 'West', pincode: '400099' },
  { id: 'del1', name: 'Delhi Hub', address: 'Air Cargo Terminal 2, IGI Airport, New Delhi – 110037', city: 'Delhi', phone: '+91 98765 43210', zone: 'North', pincode: '110037' },
  { id: 'blr1', name: 'Bangalore Hub', address: 'Air Cargo Complex, KIAL, Devanahalli – 562300', city: 'Bangalore', phone: '+91 98765 43211', zone: 'South', pincode: '562300' },
  { id: 'maa1', name: 'Chennai Hub', address: 'Air Cargo Hub, MAA Airport, Meenambakkam – 600027', city: 'Chennai', phone: '+91 98765 43212', zone: 'South', pincode: '600027' },
  { id: 'hyd1', name: 'Hyderabad Hub', address: 'RGIA Cargo Terminal, Shamshabad – 500409', city: 'Hyderabad', phone: '+91 98765 43213', zone: 'South', pincode: '500409' },
  { id: 'ccu1', name: 'Kolkata Hub', address: 'Air Cargo Complex, NSCBI Airport – 700052', city: 'Kolkata', phone: '+91 98765 43214', zone: 'East', pincode: '700052' },
  { id: 'amd1', name: 'Ahmedabad Hub', address: 'Cargo Terminal, SVPI Airport, Hansol – 382475', city: 'Ahmedabad', phone: '+91 98765 43215', zone: 'West', pincode: '382475' },
];

const PINCODES = {
  '400001': { city: 'Mumbai', state: 'Maharashtra', zone: 'West', transitDays: 'Same day', serviceable: true },
  '110001': { city: 'New Delhi', state: 'Delhi', zone: 'North', transitDays: 'Next day', serviceable: true },
  '560001': { city: 'Bangalore', state: 'Karnataka', zone: 'South', transitDays: 'Next day', serviceable: true },
  '600001': { city: 'Chennai', state: 'Tamil Nadu', zone: 'South', transitDays: 'Next day', serviceable: true },
  '500001': { city: 'Hyderabad', state: 'Telangana', zone: 'South', transitDays: '1–2 days', serviceable: true },
  '700001': { city: 'Kolkata', state: 'West Bengal', zone: 'East', transitDays: '1–2 days', serviceable: true },
  '380001': { city: 'Ahmedabad', state: 'Gujarat', zone: 'West', transitDays: 'Same day', serviceable: true },
  '411001': { city: 'Pune', state: 'Maharashtra', zone: 'West', transitDays: 'Same day', serviceable: true },
};

// GET /api/branches?search=mumbai
router.get('/', (req, res) => {
  const { search } = req.query;
  if (!search) return res.json(BRANCHES);
  const q = search.toLowerCase();
  const results = BRANCHES.filter(b =>
    b.name.toLowerCase().includes(q) ||
    b.city.toLowerCase().includes(q) ||
    b.pincode.includes(q)
  );
  res.json(results);
});

// GET /api/branches/pincode/:pin
router.get('/pincode/:pin', (req, res) => {
  const info = PINCODES[req.params.pin];
  if (info) return res.json({ pincode: req.params.pin, ...info });
  res.json({ pincode: req.params.pin, serviceable: false, message: 'May be serviceable via associate network. Call +91 8369712703.' });
});

module.exports = router;
