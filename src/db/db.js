const mongoose = require("mongoose")


async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Database was connected")
    } catch (error) {
        console.error("DATABASE CONNECTION FAILED: ", error);
        process.exit(1);
    }
}

module.exports = connectDB