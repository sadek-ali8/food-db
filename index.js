// index.js
const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();

const usersRoutes = require('./routes/users');
const adminRoutes = require('./routes/admin');
const vendorRoutes = require('./routes/vendor');
const productRoutes = require('./routes/product');
const voucherRoutes = require('./routes/voucher');
const orderRoutes = require('./routes/order');
const addressRoutes = require('./routes/address');

const app = express();
app.use(bodyParser.json());

// routes
app.use('/api/users', usersRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/products', productRoutes);
app.use('/api/vouchers', voucherRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/addresses', addressRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
