const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

public_users.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;
  if (!username || !password) {
    return res.status(400).json({message: "Username and password are required"});
  }
  if (users.some(user => user.username === username)) {
    return res.status(409).json({message: "User already exists!"});
  }
  users.push({username: username, password: password});
  return res.status(200).json({message: "User successfully registered. Now you can login"});
});

public_users.get('/', function (req, res) {
  return res.send(JSON.stringify(books, null, 4));
});

public_users.get('/isbn/:isbn', function (req, res) {
  const book = books[req.params.isbn];
  if (book) {
    return res.send(JSON.stringify(book, null, 4));
  }
  return res.status(404).json({message: "Book not found"});
});

public_users.get('/author/:author', function (req, res) {
  const result = Object.values(books).filter(book => book.author === req.params.author);
  return res.send(JSON.stringify(result, null, 4));
});

public_users.get('/title/:title', function (req, res) {
  const result = Object.values(books).filter(book => book.title === req.params.title);
  return res.send(JSON.stringify(result, null, 4));
});

public_users.get('/review/:isbn', function (req, res) {
  const book = books[req.params.isbn];
  if (book) {
    return res.send(JSON.stringify(book.reviews, null, 4));
  }
  return res.status(404).json({message: "Book not found"});
});

// Task 10: Get all books using async/await with Axios
const getAllBooks = async () => {
  try {
    const response = await axios.get("http://localhost:5000/");
    console.log(response.data);
  } catch (error) {
    console.error(error.message);
  }
};

// Task 11: Get book details by ISBN using async/await with Axios
const getBookByISBN = async (isbn) => {
  try {
    const response = await axios.get("http://localhost:5000/isbn/" + isbn);
    console.log(response.data);
  } catch (error) {
    console.error(error.message);
  }
};

// Task 12: Get book details by author using async/await with Axios
const getBooksByAuthor = async (author) => {
  try {
    const response = await axios.get("http://localhost:5000/author/" + encodeURIComponent(author));
    console.log(response.data);
  } catch (error) {
    console.error(error.message);
  }
};

// Task 13: Get book details by title using async/await with Axios
const getBooksByTitle = async (title) => {
  try {
    const response = await axios.get("http://localhost:5000/title/" + encodeURIComponent(title));
    console.log(response.data);
  } catch (error) {
    console.error(error.message);
  }
};

module.exports.general = public_users;
