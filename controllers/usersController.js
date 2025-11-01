const db = require('../db');

exports.getAllUsers = async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM users ORDER BY id');
    res.json(rows);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('SELECT * FROM users WHERE id=$1', [id]);
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.createUser = async (req, res) => {
  try {
    const { name, phone, otp, otpCreatedAt } = req.body;
    const { rows } = await db.query(
      'INSERT INTO users (name, phone, otp, otpCreatedAt) VALUES ($1,$2,$3,$4) RETURNING *',
      [name, phone, otp || null, otpCreatedAt || null]
    );
    res.status(201).json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone, otp } = req.body;
    const { rows } = await db.query(
      'UPDATE users SET name=$1, phone=$2, otp=$3 WHERE id=$4 RETURNING *',
      [name, phone, otp, id]
    );
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('DELETE FROM users WHERE id=$1 RETURNING *', [id]);
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted', user: rows[0] });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};
