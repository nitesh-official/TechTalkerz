const User = require('../models/User');
const mailSender = require('../utils/mailSender');
const bcrypt = require('bcrypt');
const crypto = require("crypto");

// Reset Password Token
exports.resetPasswordToken = async (req, res) => {

    try {
        
        // Fetch email from req body 
        const {email} = req.body;
        
        // check user is exist or not 
        const userResult = await User.findOne({email:email});

        if(!userResult) {
            return res.json({
                success: false,
                message: `This Email: ${email} is not Registered With Us Enter a Valid Email `
            });
        }

        // Generate token
        const token = crypto.randomUUID();
        console.log(token)

        //Update user by adding token and expiration time 
        const updatedDetails = await User.findOneAndUpdate(
            {email: email},
            {
                token: token,
                resetPasswordExpires: Date.now() + 5*60*1000
            },
            {new: true}
        );

        // create url 
        const url = `http://localhost:3000/update-password/${token}`

        // send mail containing the url
        await mailSender(
            email,
            "Password Reset Link",
            `Your Link for email verification is ${url}. Please click this url to reset your password.`
        );

        //Return Response
        return res.json({
            success: true,
            message: `Email Sent Successfully, Please Check Your Email to Continue Further`
        })


    } catch (error) {
        console.log(error);
        return res.status(500).json({
            error: error.message,
            success: false,
            message: 'Something went wrong while sending reset password link'
        })
    }
}

// Reset Password 
exports.resetPassword = async(req, res) => {

    try {
        
    //data fetch 
    const {password, confirmPassword, token} = req.body;

    //validation 
    if(password !== confirmPassword) {
        return res.json({
            success: false,
            message: 'Password and Confirm Password not matched'
        });
    }

    //get userDetails from db using token 
    const userDetails = await User.findOne({token: token});

    // if no entry - invalid token
    if(!userDetails) {
        return res.json({
            success: false,
            message: 'Token is invalid'
        });
    }
    
    //token time check
    if(userDetails.resetPasswordExpires < Date.now() ) {
        return res.json({
            success: false,
            message: 'Token is expired, Please regenerate your token'
        });
    }

    // hash password
    const hasedPassword = await bcrypt.hash(password, 10);

    // password update
    await User.findOneAndUpdate(
        {token: token}, 
        {password: hasedPassword},
        {new: true}
    );

    // Return Response :-
    return res.status(200).json({
        success: true,
        message: 'Password reset successful'
    })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: 'Something went wrong while sending reset password mail'
        });
    }

}