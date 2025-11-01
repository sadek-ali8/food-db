const db = require('../db');

exports.getAll = async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM product ORDER BY id');
    res.json(rows);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.getById = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('SELECT * FROM product WHERE id=$1', [id]);
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.create = async (req, res) => {
  try {
    const { name, price, image, description, vendor_id } = req.body;
    const { rows } = await db.query(
      'INSERT INTO product (name, price, image, description, vendor_id) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [name, price, image, description, vendor_id || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, image, description } = req.body;
    const { rows } = await db.query(
      'UPDATE product SET name=$1, price=$2, image=$3, description=$4 WHERE id=$5 RETURNING *',
      [name, price, image, description, id]
    );
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('DELETE FROM product WHERE id=$1 RETURNING *', [id]);
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted', product: rows[0] });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};
