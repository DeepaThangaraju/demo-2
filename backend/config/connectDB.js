const mongoose = require("mongoose");

const connectDb = async (url) => {
    try {
        await mongoose.connect(url);
        console.log("Db connected")
        
    } catch (err) {
        console.log("DB connection",err)
    }
}

module.exports = connectDb;