// Email sending temporarily disabled due to Resend API errors
// const { Resend } = require("resend");
// const { env } = require("../config");
// const { ApiError } = require("./api-error");

// const resend = new Resend(env.RESEND_API_KEY);
const sendMail = async (mailOptions) => {
  // Email sending is disabled
  // const { error } = await resend.emails.send(mailOptions);
  // if (error) {
  //   throw new ApiError(500, "Unable to send email");
  // }
  console.log("sendMail called, but email sending is disabled.");
};

module.exports = {
  sendMail,
};
