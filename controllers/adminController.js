const db = require('../db');
const bcrypt = require('bcrypt');

exports.getAll = async (req, res) => {
  try {
    const { rows } = await db.query('SELECT id, name, username, roles, active FROM admin ORDER BY id');
    res.json(rows);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.getById = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await db.query('SELECT id, name, username, roles, active FROM admin WHERE id=$1', [id]);
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.create = async (req, res) => {
  try {
    const { name, username, password, roles } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const rolesVal = roles ? JSON.stringify(roles) : JSON.stringify(['admin']);
    const { rows } = await db.query(
      'INSERT INTO admin (name, username, password, roles) VALUES ($1,$2,$3,$4) RETURNING id, name, username, roles, active',
      [name, username, hashed, rolesVal]
    );
    res.status(201).json(rows[0]);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const { rows } = await db.query('SELECT * FROM admin WHERE username=$1', [username]);
    const admin = rows[0];
    if (!admin) return res.status(401).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, admin.password);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
    // بس كمثال، ترجع معلومات (ماكو JWT هنا لكن تقدر تضيف)
    res.json({ id: admin.id, username: admin.username, roles: admin.roles, active: admin.active });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Server error' }); }
};
