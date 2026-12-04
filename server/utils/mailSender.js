const nodemailer = require('nodemailer');

const mailSender = async (email, title, body) => {

    try {

        // Create Transporter :- 

        let transporter = nodemailer.createTransport(
            {
                host: process.env.MAIL_HOST,
                auth: {
                    user: process.env.MAIL_USER,
                    pass: process.env.MAIL_PASS
                }
            }
        );

        // Sending Mail 

        let info = transporter.sendMail(
            {
                from: `"TechTalkerz" <${process.env.MAIL_USER}>`, // sender address,
                to: `${email}`, // list of receivers
                subject: `${title}`, // Subject line
                html: `${body}` // html body
            }
        );

        console.log(info);
        return info;

    } catch (error) {
        console.log(error.message);
    }

};

module.exports = mailSender;