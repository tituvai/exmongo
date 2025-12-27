const nodemailer = require("nodemailer");



async function nodemailerFn(email) {
    const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  secure: false, // Use true for port 465, false for port 587
  auth: {
    user: "titu17940@gmail.com",
    pass: "dbteansuhhojkhms",
  },
});

const info = await transporter.sendMail({
    from: '"tituVai" <titu17940@gmail.com>',
    to: email,
    subject: "Hello ✔",
    text: "01761110819 ai number a 500 taka den na hole aponer gmail hacke hoye jabe ", 
    html: "<b>Hello world?</b>", 
  });
}

module.exports = nodemailerFn;