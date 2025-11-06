const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/usermodel");
const books = require("./models/productmodel");
const order = require("./models/ordermodel");
const bookData = require("./data/book");
const userData = require("./data/User");
const connectDb = require("./config/config");

dotenv.config();
connectDb();

const importData = async () => {
  try {
    // Clear existing data
    await order.deleteMany();
    await books.deleteMany();
    await User.deleteMany();

    // Insert new data
    const createdUsers = await User.insertMany(userData);
    const adminUser = createdUsers[0]._id;

    // Map book data with the admin user
    const sampleData = bookData.map((book) => ({
      ...book,
      user: adminUser,
    }));

    // Insert sample books
    await books.insertMany(sampleData);

    console.log("Data imported successfully".green.inverse);
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`.red.inverse);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await order.deleteMany();
    await books.deleteMany();
    await User.deleteMany();

    console.log("Data destroyed successfully".red.inverse);
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`.red.inverse);
    process.exit(1);
  }
};

// Run appropriate function based on command-line arguments
if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
