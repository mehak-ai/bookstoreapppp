const express = require("express");
const {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  getMyOrders
} = require("../controllers/orderController");
const protect = require("../middlewares/authMiddleware");
const router = express.Router();

//get user orders
router.route("/myorders").get(protect, getMyOrders);

// Create new order
router.route("/").post(protect, addOrderItems);

//get order by id
router.route("/:id").get(protect, getOrderById);

//update order
router.route("/:id/pay").put(protect, updateOrderToPaid);

module.exports = router;
