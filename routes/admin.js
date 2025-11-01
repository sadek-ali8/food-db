const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/adminController');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', ctrl.create);
router.post('/login', ctrl.login); // basic login
module.exports = router;
