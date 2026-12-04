// import the requried module
const express = require('express');
const router = express.Router();

//importing middlewares and controllers
const { auth, isAdmin, isInstructor, isStudent } = require('../middlewares/auth');
const { 
    capturePayment,
    // verifySignature,
    verifyPayment,
    sendPaymentSuccessEmail
    } = require('../controllers/Payments');

// Creating routes
router.post("/capturePayment", auth, isStudent, capturePayment)
router.post("/verifyPayment", auth, isStudent, verifyPayment)
router.post(
  "/sendPaymentSuccessEmail",
  auth,
  isStudent,
  sendPaymentSuccessEmail
)
// router.post("/verifySignature", verifySignature)

module.exports = router;