const db = require('../db');

exports.getAll = async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM voucher ORDER BY id');
    res.json(rows);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.create = async (req, res) => {
  try {
    const { title, value, startDate, endDate, code, noOfUsage, minAmount, maxAmount, active } = req.body;
    const { rows } = await db.query(
      `INSERT INTO voucher (title, value, startDate, endDate, code, noOfUsage, minAmount, maxAmount, active)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [title, value, startDate, endDate, code, noOfUsage, minAmount, maxAmount, active]
    );
    res.status(201).json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};
