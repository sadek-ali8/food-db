const db = require('../db');

exports.getAll = async (req, res) => {
  try {
    // note: quoting "order" to be safe
    const { rows } = await db.query('SELECT * FROM "order" ORDER BY id');
    res.json(rows);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.getById = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('SELECT * FROM "order" WHERE id=$1', [id]);
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.create = async (req, res) => {
  try {
    const { totalPrice, totalDiscount, vendor_id, voucher_id, user_id, products_JSON, voucher_JSON, status } = req.body;
    const { rows } = await db.query(
      `INSERT INTO "order" (totalPrice, totalDiscount, vendor_id, voucher_id, user_id, products_JSON, voucher_JSON, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [totalPrice, totalDiscount, vendor_id || null, voucher_id || null, user_id || null, products_JSON || null, voucher_JSON || null, status || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};
