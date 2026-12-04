const User = require('../models/User');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// auth 
exports.auth = async(req, res, next) => {

    try {
        
		const token =
			req.cookies.token ||			
			req.header("Authorization").replace("Bearer ", "");

        // if token is missing, then send response 
        if(!token) {
            return res.status(401).json({
                success: false,
                message: 'Token is missing'
            });
        }

        // verify the token 
        try {
            
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            console.log(decode);
            req.user = decode;

        } catch (error) {
            return res.status(401).json({
                success: false,
                message: 'Token is invalid'
            });
        }

        next();

    } catch (error) {
            return res.status(401).json({
                success: false,
                message: 'Something went wrong while validating the token'
            });
    }
}

// isStudent
exports.isStudent = async (req, res, next) => {

    try {
        
        //verify account role:-
        if(req.user.accountType !== "Student") {
            return res.status(401).json({
                success: false,
                message: 'This is a protected route for Students only'
            });
        }
        next();

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'User role cannot be verified'
        })
    }
}

// isInstructor
exports.isInstructor = async (req, res, next) => {
	try {
		const userDetails = await User.findOne({ email: req.user.email });
		console.log(userDetails);

		console.log(userDetails.accountType);

		if (userDetails.accountType !== "Instructor") {
			return res.status(401).json({
				success: false,
				message: "This is a Protected Route for Instructor",
			});
		}
		next();
	} catch (error) {
		return res
			.status(500)
			.json({ success: false, message: `User Role Can't be Verified` });
	}
};

// isAdmin
exports.isAdmin = async (req, res, next) => {

    try {
        
        //verify account role:-
        if(req.user.accountType !== "Admin") {
            return res.status(401).json({
                success: false,
                message: 'This is a protected route for Admin only'
            });
        }
        next();

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'User role cannot be verified'
        })
    }
} 