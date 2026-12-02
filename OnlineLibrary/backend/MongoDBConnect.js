const mongoose = require("mongoose");

const MONG_URI = "mongodb://127.0.0.1:27017/BooksData";

async function connectDB() {
    try {
        await mongoose.connect(MONG_URI);

        console.log(`Connection successful to ${MONG_URI}`);
        console.log(`Mongoose version: ${mongoose.version}`);

    } catch (error) {
        console.error(`Error occurred: ${error.message}`);
        process.exit(1);
    }
}

module.exports = connectDB;