const mongoose = require('mongoose');
const mailSender = require('../utils/mailSender');
const otpTemplate = require('../mail/templates/emailVerificationTemp');

const OTPSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
        },
        otp: {
            type: Number,
            required: true
        },
        createdAt: {
            type: Date,
            default: Date.now(),
            expires: 10*60
        }
    }
);


// Creating a function to send a mail :- 

async function sendVerificationEmail(email, otp) {
    
    // Send mail: -
    try {
        
        const mailResponse = await mailSender(email, "Verification Email from TechTalkerz", otpTemplate(otp));

        console.log("Email Send Successfully", mailResponse)
        
    } catch (error) {
        console.log("Error occured while sending email", error);
        throw error;
    }
}

// Creating pre middleware 

OTPSchema.post("save", async function(next) {
    await sendVerificationEmail(this.email, this.otp);
    next;
});

// Define a post-save hook to send email after the document has been saved
// OTPSchema.pre("save", async function (next) {
// 	console.log("New document saved to database");

// 	// Only send an email when a new document is created
// 	if (this.isNew) {
// 		await sendVerificationEmail(this.email, this.otp);
// 	}
// 	next;
// });


module.exports = mongoose.model("OTP", OTPSchema);