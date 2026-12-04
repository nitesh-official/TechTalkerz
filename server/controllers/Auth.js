const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Profile = require('../models//Profile');
const OTP = require('../models/OTP');
const otpGenerator = require('otp-generator');
const mailSender = require("../utils/mailSender")
const { passwordUpdate } = require("../mail/templates/passwordUpdate")
require("dotenv").config()

// sendOTP
exports.sendOTP = async (req, res) => {

    try {
        
        // fetch email from request body:-
        const {email} = req.body;

        //check if user already exist 
        const checkUserExist = await User.findOne({email});

        // if user already exist, then return a response 
        if(checkUserExist) {
            return res.status(401).json({
                success: false,
                message: "User already registered"
            })
        }

        // genrate Otp :- 
        var otp = otpGenerator.generate(6, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false
        });

        // check unique otp or not 
        const result = await OTP.findOne({otp: otp});

        console.log("Result is Generate OTP Func")
        console.log("OTP generated: ", otp);
        console.log("Result", result)

        while(result) {
            otp = otpGenerator.generate(6, {
                upperCaseAlphabets: false,
                lowerCaseAlphabets: false,
                specialChars: false
            });
            result = await OTP.findOne({otp: otp});
        }

        // creating an otp payload object :-
        const otpPayload = {email, otp};

        // Create an entry for OTP 
        const otpBody = await OTP.create(otpPayload);
        console.log("OTP Body", otpBody);

        //return response successfull :- 
        res.status(200).json({
            success: true,
            message: "OTP Sent Successfully",
            otp
        })

    } catch (error) {
        console.log(error);
        
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

// Signup Controller for Registering USers
exports.signUp = async(req, res) => {

    try {
        
        // fetch data from req body
        const {
            firstName, 
            lastName, 
            email, 
            password,
            confirmPassword,
            accountType,
            otp
        } = req.body;

        // Basic Validation:-
        if(!firstName || 
            !lastName || 
            !email || 
            !password || 
            !confirmPassword || 
            !otp 
        ) {
            return res.status(403).json({
                success: false,
                message: "All fields are required"
            })
        }

        // Check if password and confirm password match
        if(password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Password and ConfirmPassword doesn't match ! Please try again."
            });
        }

        // check user exist 
        const existingUser = await User.findOne({email});

        if(existingUser) {
            return res.status(400).json({
                success: false,
                message: "User is already registered"
            });
        }

        // Find most recent otp stored for the email 
        const recentOtpRecord = await OTP.findOne({email}).sort({createdAt: -1}).limit(1)
        const recentOtp = recentOtpRecord.otp;

        // validate OTP 
        if(!recentOtp) {
            // case otp not found 
            return res.status(400).json({
                success:false,
                message: "OTP Not Found"
            });
        }

        // 2. Validate OTP (Comparing the input 'otp' with the database 'recentOtp.otp')
        if(otp!=recentOtp) {
            // Invalid Otp 
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }

        // Hash Password -
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create the user
        let approved = ""
        approved === "Instructor" ? (approved = false) : (approved = true)

        // Set the Additional Profile detail For User
        const profileDetails = await Profile.create({
            gender: null,
            dateOfBirth: null,
            about: null,
            contactNumber: null
        });

        // save entry into db
        const user = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            accountType: accountType,
            approved: approved,
            additionalDetails: profileDetails._id,
            image: `https://api.dicebear.com/5.x/initials/svg?seed=${firstName} ${lastName}`,
        })

        // return res
        return res.status(200).json({
            success: true,
            message: "User is Registered Successfully",
            user
        });

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "User not registered, Please try again"
        })
    } 

}

// Login
exports.logIn = async (req, res) => {

    try {
        
        // Get email and password from request body
        const {email, password} = req.body;

        // basic validation 
        if(!email || !password) {
            return res.status(403).json({
                success: false,
                message: "Please Fill up All the Required Fields"
            })
        }

        // check user exist or not 
        const user = await User.findOne({email}).populate("additionalDetails");

        // If user not found with provided email
        if(!user) {
            return res.status(401).json({
                success: false,
                message: "User is not registered, please signup first"
            });
        }

        // matching password from database and generate JWT Token 
        const ispassmatch = await bcrypt.compare(password, user.password);
        if(ispassmatch) {
            const payload = {
                email: user.email,
                id: user._id,
                accountType: user.accountType
            }

            const token = jwt.sign(payload, process.env.JWT_SECRET, {
                expiresIn: "24h"
            });

            // Save token to user document in database
            user.token = token;
            user.password = undefined;

            //Create cookie and send response
            const options = {
                expiresIn: new Date(Date.now() + 3*24*60*60*1000),
                httpOnly:true
            }
            res.cookie("token", token, options).status(200).json({
                success: true,
                token,
                user,
                message: 'Loggen in successfully'
            })
        } else{
            return res.status(401).json({
                success: false,
                message: 'Password is incorrect'
            });
        }     

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: 'Login Failure, please try again'
        })
    }
}

// Controller for Changing Password
exports.changePassword = async (req, res) => {
  try {
    // Get user data from req.user
    const userDetails = await User.findById(req.user.id)

    // Get old password, new password, and confirm new password from req.body
    const { oldPassword, newPassword } = req.body

    // Validate old password
    const isPasswordMatch = await bcrypt.compare(
      oldPassword,
      userDetails.password
    )
    if (!isPasswordMatch) {
      // If old password does not match, return a 401 (Unauthorized) error
      return res
        .status(401)
        .json({ success: false, message: "The password is incorrect" })
    }

    // Update password
    const encryptedPassword = await bcrypt.hash(newPassword, 10)
    const updatedUserDetails = await User.findByIdAndUpdate(
      req.user.id,
      { password: encryptedPassword },
      { new: true }
    )

    // Send notification email
    try {
      const emailResponse = await mailSender(
        updatedUserDetails.email,
        "Password for your account has been updated",
        passwordUpdate(
          updatedUserDetails.email,
          `Password updated successfully for ${updatedUserDetails.firstName} ${updatedUserDetails.lastName}`
        )
      )
      console.log("Email sent successfully:", emailResponse.response)
    } catch (error) {
      // If there's an error sending the email, log the error and return a 500 (Internal Server Error) error
      console.error("Error occurred while sending email:", error)
      return res.status(500).json({
        success: false,
        message: "Error occurred while sending email",
        error: error.message,
      })
    }

    // Return success response
    return res
      .status(200)
      .json({ success: true, message: "Password updated successfully" })
  } catch (error) {
    // If there's an error updating the password, log the error and return a 500 (Internal Server Error) error
    console.error("Error occurred while updating password:", error)
    return res.status(500).json({
      success: false,
      message: "Error occurred while updating password",
      error: error.message,
    })
  }
}