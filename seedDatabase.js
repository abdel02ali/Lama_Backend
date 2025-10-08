const { db } = require('./config/firebase'); // your firebaseAdmin.js

async function seed() {
  // Products
  await db.collection('products').doc('sampleProduct').set({
    name: 'Sample Product',
    category: 'Fruit',
    quantity: 10,
    price: 2.5
  });

  // Clients
  await db.collection('clients').doc('sampleClient').set({
    name: 'Sample Client',
    email: 'client@example.com'
  });

  // Invoices
  await db.collection('invoices').doc('sampleInvoice').set({
    clientId: 'sampleClient',
    products: ['sampleProduct'],
    total: 25
  });

  console.log('✅ Database seeded with sample data');
}

seed().then(() => process.exit());
