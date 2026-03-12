const mongoose = require("mongoose")

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://saivamsid4_db_user:kOv9pteMdpx47ml1@cluster0.hp0klnm.mongodb.net/testing?retryWrites=true&w=majority")
    console.log("MongoDB Connected")
  } catch (error) {
    console.log(error)
  }
}

module.exports = connectDB