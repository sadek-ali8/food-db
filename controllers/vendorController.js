const db = require('../db');

exports.getAll = async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM vendor ORDER BY id');
    res.json(rows);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.getById = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('SELECT * FROM vendor WHERE id=$1', [id]);
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.create = async (req, res) => {
  try {
    const { name, description, address, cover, logo, user_id } = req.body;
    const { rows } = await db.query(
      'INSERT INTO vendor (name, description, address, cover, logo, user_id) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
      [name, description, address, cover, logo, user_id || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, address, cover, logo } = req.body;
    const { rows } = await db.query(
      'UPDATE vendor SET name=$1, description=$2, address=$3, cover=$4, logo=$5 WHERE id=$6 RETURNING *',
      [name, description, address, cover, logo, id]
    );
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('DELETE FROM vendor WHERE id=$1 RETURNING *', [id]);
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted', vendor: rows[0] });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};
