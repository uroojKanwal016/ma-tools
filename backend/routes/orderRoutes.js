const express = require("express");

const router = express.Router();

const {
  createOrder,
  getOrders,
  getOrder,
  getOrderByNumber,
  updateOrder,
  deleteOrder,
} = require("../controllers/orderController");

router.post("/", createOrder);

router.get("/", getOrders);

// Track order by order number
router.get(
  "/track/:orderNumber",
  getOrderByNumber
);

router.get("/:id", getOrder);

router.put("/:id", updateOrder);

router.delete("/:id", deleteOrder);

module.exports = router;