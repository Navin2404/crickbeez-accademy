const nodemailer = require("nodemailer");
//const sgMail = require("@sendgrid/mail");

// Create the transporter outside the function scope to reuse it
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: true,
  //service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
  // tls: {
  //   rejectUnauthorized: false, // Disable certificate validation
  // },
  connectionTimeout: 10000,
});

//SMTP.GMAIL
export const sendEmailNotificationByGmail = async (
  toEmail: any,
  subject: any,
  html: any,
  attachments: any = "",
  fromEmail: any = ""
) => {
  try {
    let info: any = await transporter.sendMail({
      from: process.env.EMAIL_USER, //fromEmail
      to: toEmail,
      subject: subject,
      html: html,
      attachments: attachments,
    });

    return { "Message sent: %s": info?.messageId };
  } catch (error: any) {
    console.log("email error=>", error);
    return { error: error?.message };
  }
};

//SMTP.SEND GRID
// export const sendEmailNotificationBySendGrid = async (
//   toEmail: any,
//   subject: any,
//   html: any,
//   attachments: any = [],
//   fromEmail: any = ""
// ) => {
//   sgMail.setApiKey(process.env.SEND_GRID_API_KEY);

//   // Define the email data
//   const info: any = {
//     to: toEmail,
//     from: process.env.EMAIL_USER, //fromEmail
//     subject: subject,
//     //text: '',
//     html: html,
//     attachments: attachments,
//   };

//   // attachments: [
//   //   {
//   //       content: fileContent,
//   //       filename: 'file.txt',
//   //       type: 'plain/text',
//   //       disposition: 'attachment',
//   //       content_id: 'mytext',
//   //   },
//   // ],

//   return await sgMail
//     .send(info)
//     .then((response: { data: { data: any } }) => {
//       return response.data ? response.data : response;
//     })
//     .catch((error: any) => {
//       console.log("Send grid error=>", error);
//       return error;
//     });
// };
