const Book = require("../models/productmodel");
const asyncHandler = require("express-async-handler");

const getBooks = asyncHandler(async (req, res) => {
  const books = await Book.find({});
  // throw new Error("Some Error");
  res.json(books);
});

const getBook = asyncHandler(async (req, res) => {
  const bookById = await Book.findById(req.params.id); // Add await here
  if (bookById) {
    res.json(bookById);
  } else {
    res.status(404).send("Book not found");
  }
});

module.exports = { getBooks, getBook };
