const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      required: true,
    },
    loginType: {
      type: String,
      default: "Google",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
