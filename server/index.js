const express = require('express');
const app = express();

const {dbConnect} = require('../server/config/database');
const {cloudinaryConnect} = require('./config/cloudinary');
const fileUpload = require('express-fileupload');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const dotenv = require('dotenv');

//import routes 
const userRoutes = require('./routes/User');
const profileRoutes = require('./routes/Profile');
const paymentRoutes = require('./routes/Payments');
const courseRoutes = require('./routes/Course');
const contactUsRoute = require("./routes/Contact");


// Loading environment variables from .env file
dotenv.config();

// Setting up port number
const Port = process.env.PORT || 4000

//database connect
dbConnect();


// middlewares
app.use(express.json()); 
app.use(cookieParser());
app.use(
    cors(
        {
            origin: "*",
            credentials: true
        }
    )
);
app.use(
    fileUpload({
        useTempFiles: true,
        tempFileDir: "/tmp",
    })
)

//cloudinary connection
cloudinaryConnect();

// Mount Routes :-
app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/course", courseRoutes);
app.use("/api/v1/payment", paymentRoutes);
app.use("/api/v1/reach", contactUsRoute);

// Testing the server
app.get("/", (req, res) => {
    return res.json({
        success: true,
        message: 'Your server is up and running...'
    })
})
 
//Active Server;-
app.listen(Port, () => {
    console.log(`Server Running At PORT ${Port}`)
});

