// const nodemailer = require('nodemailer');

// const mailSender = async (email, title, body) => {

//     try {

//         // Create Transporter :- 

//         let transporter = nodemailer.createTransport(
//             {
//                 host: process.env.MAIL_HOST,
//                 auth: {
//                     user: process.env.MAIL_USER,
//                     pass: process.env.MAIL_PASS
//                 }
//             }
//         );

//         // Sending Mail 

//         let info = transporter.sendMail(
//             {
//                 from: `"TechTalkerz" <${process.env.MAIL_USER}>`, // sender address,
//                 to: `${email}`, // list of receivers
//                 subject: `${title}`, // Subject line
//                 html: `${body}` // html body
//             }
//         );

//         console.log(info);
//         return info;

//     } catch (error) {
//         console.log(error.message);
//     }

// };

// module.exports = mailSender;

//<----------------------------------------------------------------------------------------------------------------------------->

// Instead of using nodemailer, we are now using axios to send emails via Brevo API. The code below is the updated mailSender function that uses axios to send emails.

//<----------------------------------------------------------------------------------------------------------------------------->

const axios = require('axios');

const mailSender = async (email, title, body) => {
    
    const apiKey = process.env.BREVO_API_KEY
    const url = 'https://api.brevo.com/v3/smtp/email'

    const emailData = {

        sender:{ 
            name: "TechTalkerz", 
            email: process.env.MAIL_USER 
        },
        to:[
            { 
                email: `${email}` 
            }
        ],
        subject: title,
        htmlContent: body,
    }

  try {
    const response = await axios.post(url, emailData,{
      headers: {
        'content-type': 'application/json',
        'api-key': apiKey
      }
    });

    return response.data;

  } catch (error) {
    console.log("Error message :", error.message);
    throw error;
  }
};

module.exports = mailSender;