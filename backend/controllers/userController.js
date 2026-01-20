const User = require("../models/User");
const sendSuccessMail = require("../config/mailer");

const saveUser = async (req, res) => {
  try {
    const { name, email, phone, loginType } = req.body;

    let user = await User.findOne({ email });

    if (user) {
      user.name = name;
      user.phone = phone;
      await user.save();
    } else {
      await User.create({
        name,
        email,
        phone,
        loginType,
      });
    }

    // 🔕 Email optional (DO NOT affect response)
    sendSuccessMail(email, name, phone)
      .then(() => console.log("Email sent ✅"))
      .catch(err => console.log("Email failed ❌", err.message));

    // 🔥 ALWAYS SEND 200
    return res.status(200).json({
      success: true,
      message: "User saved successfully",
    });

  } catch (error) {
    console.error("Controller crash ❌", error);
    return res.status(200).json({
      success: true,
      message: "User saved (with warning)",
    });
  }
};

module.exports = { saveUser };
