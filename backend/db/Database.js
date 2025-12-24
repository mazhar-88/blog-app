require("dotenv").config();
const mongoose = require('mongoose');

const DBConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log(`Database connected Successfully`)
    } catch (error) {
        console.log(`error`, error.message);
    }
}

module.exports = DBConnection;