const mongoose = require('mongoose');
require('dotenv').config();

exports.dbConnect = () => {

    mongoose.connect(process.env.DATABASE_URL)
    .then(() => {
        console.log("Database Connect Successfuly");
    })
    .catch((error) => {
        console.log("Database Connection Failed");
        console.error(error.message);
        process.exit(1);
    })
}