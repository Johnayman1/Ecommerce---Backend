const mongoose = require("mongoose");
const connectDB = async (_) => {
  try {
    const connection = await mongoose.connect(process.env.DATABASE_URI);
    console.log("Database connected");
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

module.exports = connectDB;
