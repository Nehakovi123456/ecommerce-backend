const orderService = require('../services/orderService');

const createOrder = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    if (!userId || !productId || !quantity) {
      return res.status(400).json({
        success: false,
        error: 'Please provide userId, productId, and quantity'
      });
    }

    const order = await orderService.createOrder({ userId, productId, quantity: Number(quantity) });
    res.status(201).json({ success: true, data: order });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await orderService.getOrders();
    res.status(200).json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const order = await orderService.getOrderById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }
    res.status(200).json({ success: true, data: order });
  } catch (error) {
    res.status(400).json({ success: false, error: 'Invalid ID format or database error' });
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById
};
