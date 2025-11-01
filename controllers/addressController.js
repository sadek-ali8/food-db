const db = require('../db');

exports.getByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const { rows } = await db.query('SELECT * FROM address WHERE user_id=$1 ORDER BY id', [userId]);
    res.json(rows);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.create = async (req, res) => {
  try {
    const { name, latlang, user_id } = req.body;
    const { rows } = await db.query(
      'INSERT INTO address (name, latlang, user_id) VALUES ($1,$2,$3) RETURNING *',
      [name, latlang, user_id]
    );
    res.status(201).json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};
