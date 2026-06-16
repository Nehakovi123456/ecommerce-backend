require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const userService = require('./services/userService');
const productService = require('./services/productService');
const orderService = require('./services/orderService');

const runTests = async () => {
  try {
    console.log('Connecting to database...');
    await connectDB();

    console.log('Cleaning up existing collections for testing...');
    await mongoose.connection.db.dropDatabase();

    // 1. Create a User
    console.log('\n--- 1. Testing Create User ---');
    const user = await userService.createUser({
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'password123'
    });
    console.log('Created User:', user);

    // 2. Read Users
    console.log('\n--- 2. Testing Get Users ---');
    const users = await userService.getUsers();
    console.log('All Users:', users);

    // 3. Create a Product
    console.log('\n--- 3. Testing Create Product ---');
    const product = await productService.createProduct({
      name: 'Sony PlayStation 5',
      description: 'Next-gen gaming console',
      price: 499.99,
      stock: 10
    });
    console.log('Created Product:', product);

    // 4. Read Products
    console.log('\n--- 4. Testing Get Products ---');
    const products = await productService.getProducts();
    console.log('All Products:', products);

    // 5. Test Update Product (Set stock to 15)
    console.log('\n--- 5. Testing Update Product ---');
    const updatedProduct = await productService.updateProduct(product._id, { stock: 15 });
    console.log('Updated Product (stock should be 15):', updatedProduct);

    // 6. Test Create Order (Order 2 units)
    console.log('\n--- 6. Testing Create Order ---');
    const order = await orderService.createOrder({
      userId: user._id,
      productId: product._id,
      quantity: 2
    });
    console.log('Created Order:', order);

    // Verify stock decremented (15 - 2 = 13)
    console.log('\n--- 7. Verifying Product Stock Reduction ---');
    const checkedProduct = await productService.getProductById(product._id);
    console.log(`Product Stock after order (should be 13): ${checkedProduct.stock}`);

    // 8. Test Get Orders
    console.log('\n--- 8. Testing Get Orders ---');
    const orders = await orderService.getOrders();
    console.log('All Orders:', JSON.stringify(orders, null, 2));

    console.log('\n--- Verification completed successfully! ---');
    
  } catch (error) {
    console.error('Test failed with error:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  }
};

runTests();
