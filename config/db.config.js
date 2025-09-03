
const mongoose = require('mongoose');

const db = async () => {
    try {
        await mongoose.connect(process.env.DatabaseConnectionString)
        console.log("Connected to", mongoose.connection.host);
    } catch (error) {
        console.error("Connection error:", error);
    }
}

module.exports = db;
