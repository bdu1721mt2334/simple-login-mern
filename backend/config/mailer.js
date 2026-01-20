const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendSuccessMail = async (to, name, phone) => {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: "Profile Saved Successfully ✅",
    html: `
      <h3>Hello ${name},</h3>
      <p>Your profile details have been saved successfully.</p>
      <p><b>Phone:</b> ${phone}</p>
      <br/>
      <p>Thank you for using our app.</p>
    `,
  });
};

module.exports = sendSuccessMail;
