const express = require("express");
const { getBooks, getBook } = require("../controllers/bookcontroller");
const router = express.Router();

// Get route for all books
router.route("/books").get(getBooks);

// Get single book by ID
router.route("/books/:id").get(getBook) 

module.exports = router;
