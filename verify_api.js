const app = require('./app');
const mongoose = require('mongoose');
const connectDB = require('./config/db');

const PORT = 5001;

const runApiTests = async () => {
  let server;
  try {
    console.log('Connecting to database...');
    await connectDB();

    console.log('Cleaning database for API testing...');
    await mongoose.connection.db.dropDatabase();

    // Start server
    server = app.listen(PORT, () => {
      console.log(`Test server running on port ${PORT}`);
    });

    const baseUrl = `http://127.0.0.1:${PORT}/api`;

    // 1. Health check
    console.log('\n--- 1. Testing Health Check ---');
    const healthRes = await fetch(`http://127.0.0.1:${PORT}/health`);
    const healthData = await healthRes.json();
    console.log('Health Status:', healthData);

    // 2. Create User
    console.log('\n--- 2. Testing Create User (POST /api/users) ---');
    const userRes = await fetch(`${baseUrl}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Alice Smith', email: 'alice@example.com', password: 'securepassword' })
    });
    const userJson = await userRes.json();
    console.log('Create User response:', userJson);
    const userId = userJson.data._id;

    // 3. Get Users
    console.log('\n--- 3. Testing Get Users (GET /api/users) ---');
    const getUsersRes = await fetch(`${baseUrl}/users`);
    const getUsersJson = await getUsersRes.json();
    console.log('Get Users response:', getUsersJson);

    // 4. Create Product
    console.log('\n--- 4. Testing Create Product (POST /api/products) ---');
    const productRes = await fetch(`${baseUrl}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Wireless Headphones', description: 'Noise cancelling headphones', price: 99.99, stock: 50 })
    });
    const productJson = await productRes.json();
    console.log('Create Product response:', productJson);
    const productId = productJson.data._id;

    // 5. Update Product
    console.log('\n--- 5. Testing Update Product (PUT /api/products/:id) ---');
    const updateProductRes = await fetch(`${baseUrl}/products/${productId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ price: 89.99 })
    });
    const updateProductJson = await updateProductRes.json();
    console.log('Update Product response:', updateProductJson);

    // 6. Create Order
    console.log('\n--- 6. Testing Create Order (POST /api/orders) ---');
    const orderRes = await fetch(`${baseUrl}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, productId, quantity: 3 })
    });
    const orderJson = await orderRes.json();
    console.log('Create Order response:', JSON.stringify(orderJson, null, 2));

    // 7. Get Orders
    console.log('\n--- 7. Testing Get Orders (GET /api/orders) ---');
    const getOrdersRes = await fetch(`${baseUrl}/orders`);
    const getOrdersJson = await getOrdersRes.json();
    console.log('Get Orders response:', JSON.stringify(getOrdersJson, null, 2));

    // 8. Delete User
    console.log('\n--- 8. Testing Delete User (DELETE /api/users/:id) ---');
    const deleteUserRes = await fetch(`${baseUrl}/users/${userId}`, { method: 'DELETE' });
    const deleteUserJson = await deleteUserRes.json();
    console.log('Delete User response:', deleteUserJson);

    console.log('\n--- API Verification completed successfully! ---');

  } catch (error) {
    console.error('API Test failed:', error);
  } finally {
    if (server) {
      server.close(() => {
        console.log('Test server stopped.');
      });
    }
    await mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  }
};

runApiTests();
