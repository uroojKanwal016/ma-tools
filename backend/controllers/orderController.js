const nodemailer = require("nodemailer");
const Order = require("../models/Order");


const transporter =
  nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });


const createOrder = async (
  req,
  res
) => {
  try {
    const orderNumber =
      "MAT-" +
      Date.now() +
      "-" +
      Math.floor(
        Math.random() * 1000
      );

    const order =
      await Order.create({
        ...req.body,
        orderNumber,
      });

    if (order.email) {
      await transporter.sendMail({
       from:
       `"MA Tools" <${process.env.EMAIL_USER}>`,
       
        to: order.email,

        subject:
          "MA Tools Order Confirmation",

        html: `
          <h2>Order Confirmed</h2>

          <p>Hello ${order.customerName},</p>

          <p>Your order has been placed successfully.</p>

          <p>
            <strong>Order Number:</strong>
            ${order.orderNumber}
          </p>

          <p>
            <strong>Total Amount:</strong>
            Rs ${order.total}
          </p>

          <p>
            <strong>Status:</strong>
            ${order.status}
          </p>

          <p>
            Thank you for shopping with
            MA Tools.
          </p>
        `,
      });
    }

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({
      message:
        "Failed to create order",
      error:
        error.message,
    });
  }
};

// Get All Orders
const getOrders = async (
  req,
  res
) => {
  try {
    const orders =
      await Order.find().sort({
        createdAt: -1,
      });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message:
        "Failed to fetch orders",
      error: error.message,
    });
  }
};

// Get Single Order
const getOrder = async (
  req,
  res
) => {
  try {
    const order =
      await Order.findById(
        req.params.id
      );

    if (!order) {
      return res.status(404).json({
        message:
          "Order not found",
      });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({
      message:
        "Failed to fetch order",
      error: error.message,
    });
  }
};

// Update Order Status
const updateOrder = async (
  req,
  res
) => {
  try {
    const order =
      await Order.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    if (!order) {
      return res.status(404).json({
        message:
          "Order not found",
      });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({
      message:
        "Failed to update order",
      error: error.message,
    });
  }
};

// Delete Order
const deleteOrder = async (
  req,
  res
) => {
  try {
    const order =
      await Order.findByIdAndDelete(
        req.params.id
      );

    if (!order) {
      return res.status(404).json({
        message:
          "Order not found",
      });
    }

    res.json({
      message:
        "Order deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message:
        "Failed to delete order",
      error: error.message,
    });
  }
};

const getOrderByNumber = async (
  req,
  res
) => {
  try {
    const order = await Order.findOne({
      orderNumber:
        req.params.orderNumber,
    });

    if (!order) {
      return res.status(404).json({
        message:
          "Order not found",
      });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({
      message:
        "Failed to fetch order",
      error: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrder,
  getOrderByNumber,
  updateOrder,
  deleteOrder,
};