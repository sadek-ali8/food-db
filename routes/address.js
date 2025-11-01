const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/addressController');

router.get('/user/:userId', ctrl.getByUser);
router.post('/', ctrl.create);

module.exports = router;
