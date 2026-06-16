const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');

const createOrder = async (orderData) => {
  const { userId, productId, quantity } = orderData;

  // 1. Verify user exists
  const user = await User.findById(userId);
  if (!user) {
    throw new Error('User not found');
  }

  // 2. Verify product exists
  const product = await Product.findById(productId);
  if (!product) {
    throw new Error('Product not found');
  }

  // 3. Verify stock
  if (product.stock < quantity) {
    throw new Error(`Insufficient stock. Available stock: ${product.stock}`);
  }

  // 4. Calculate total amount
  const totalAmount = product.price * quantity;

  // 5. Decrement stock
  product.stock -= quantity;
  await product.save();

  // 6. Create order
  const order = new Order({
    user: userId,
    product: productId,
    quantity,
    totalAmount
  });

  await order.save();
  
  // Populate user and product info for response
  return await Order.findById(order._id)
    .populate('user', 'name email')
    .populate('product', 'name price');
};

const getOrders = async () => {
  return await Order.find({})
    .populate('user', 'name email')
    .populate('product', 'name price');
};

const getOrderById = async (id) => {
  return await Order.findById(id)
    .populate('user', 'name email')
    .populate('product', 'name price');
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById
};
