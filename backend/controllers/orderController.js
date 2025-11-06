const asyncHandler = require("express-async-handler");
const Order = require("../models/ordermodel");

const addOrderItems = asyncHandler(async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
  } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400).json({ message: "No Order Found" });
    return;
  }

  let itemsPrice = 0;
  let shippingPrice = 0;
  let taxPrice = 0;

  for (const item of orderItems) {
    itemsPrice += parseFloat(item.price) * item.qty;
  }

  if (itemsPrice > 500) {
    shippingPrice = 0;
  } else {
    shippingPrice = 50;
  }

  taxPrice = parseFloat((0.15 * itemsPrice).toFixed(2));

  const totalPrice = parseFloat((itemsPrice + shippingPrice + taxPrice).toFixed(2));

  const order = new Order({
    user: req.user._id,
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice: parseFloat(itemsPrice.toFixed(2)),
    taxPrice: parseFloat(taxPrice.toFixed(2)),
    shippingPrice: parseFloat(shippingPrice.toFixed(2)),
    totalPrice: parseFloat(totalPrice.toFixed(2)),
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
});

//get order by id
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate(
    "user",
    "name email"
  );
  if (order) {
    res.json(order);
  } else {
    res.status(404);
    throw new Error("Order Not Found");
  }
});

//paid endpoint
const updateOrderToPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (order) {
    order.isPaid = true;
    order.paidAt = Date.now();
    order.paymentResult = {
      id: req.body.id,
      status: req.body.status,
      update_time: req.body.update_time,
      email_address: req.body.email_payer,
    };
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error("Order Not Found");
  }
});

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate(
    "user",
    "name email"
  );
  res.json(orders);
});

module.exports = { addOrderItems, getOrderById, updateOrderToPaid, getMyOrders };