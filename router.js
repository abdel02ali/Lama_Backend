// router.js
const express = require('express');
const router = express.Router();

// Import your routes
const invoiceRoutes = require('./routes/invoiceRoutes');
const productRoutes = require('./routes/productRoutes');
const clientRoutes = require('./routes/clientRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');


// Use your routes
router.use('/invoices', invoiceRoutes);
router.use('/products', productRoutes);
router.use('/clients', clientRoutes);
router.use('/dashboard', dashboardRoutes);
// Health check endpoint
router.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Lama Gest API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Root endpoint
router.get('/', (req, res) => {
  res.json({ 
    message: 'Lama Gest Inventory Management API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      invoices: '/api/invoices'
    }
  });
});

module.exports = router;