const mongoose = require('mongoose');

function connectDB () {
    mongoose.connect(
        process.env.MONGO_URL,
    ).then(() => {
        console.log("Connected to MongoDB");
    })
}

connectDB()

module.exports = mongoose;