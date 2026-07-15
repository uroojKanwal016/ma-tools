const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const loginAdmin = async (
  req,
  res
) => {
  try {
    const {
      username,
      email,
      password,
    } = req.body;

    const admin =
        await Admin.findOne({
            username,
            email,
        });

    if (!admin) {
      return res.status(401).json({
        message:
          "Invalid credentials",
      });
    }

    const valid =
      password === admin.password;

    if (!valid) {
      return res.status(401).json({
        message:
          "Invalid credentials",
      });
    }

    const token =
      jwt.sign(
        {
          id: admin._id,
          username:
            admin.username,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "7d",
        }
      );

      console.log("TOKEN CREATED");

      console.log("SENDING RESPONSE");


    res.json({
      token,
      username:
        admin.username,
      email:
        admin.email,
    });
  } catch (error) {
    res.status(500).json({
      message:
        error.message,
    });
  }
};

module.exports = {
  loginAdmin,
};