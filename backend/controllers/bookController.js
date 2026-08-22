const Book = require("../models/Book");
const bookService = require("../services/bookService");

// Get Books 
const getBooks = async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({
            message : error.message
        });
    }
};

// Creating Books 
const createBook = async (req, res) => {
    try {
        const book = await bookService.createBook(req.body);
        res.status(201).json(book);
    } catch (error) {
        res.status(error.status || 500).json({
            message : error.message,

            existingBook : error.existingBook || null
        });
    }
};

// add copy of book
addBookCopy = async (req, res) => {
    try {

        const data = {
            ...req.body,
            bookCode: Number(req.params.bookCode)
        };

        const book = await bookService.addBookCopy(data);

        res.status(201).json(book);

    } catch (error) {

        res.status(error.status || 500).json({
            message: error.message
        });

    }
};

// Updating Book 
const updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new : true,
                runValidators : true
            }
        );

        if (!book) {
            return res.status(404).json({
                message : "Book Not Found"
            });
        }

        res.json(book);

    } catch (error) {
        res.status(500).json({
            message : error.message
        });
    }
};

// Delete Book 
const deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        
        if (!book) {
            return res.status(404).json({
                message : "Book Not Found"
            });
        }

        res.json({
            message : "Book Deleted successfully",
            book : book
        });

    } catch (error) {
        res.status(500).json({
            message : error.message
        });
    }
};

// Add Multiple Books 
const addMultipleBookCopies = async (req, res) => {
    try{
        const data = {
            ...req.body,
            bookCode : Number(req.params.bookCode)
        };

        const copies = await bookService.addMultipleBookCopies(data);
        res.status(201).json({
            message : `${copies.length} copies added succesfully.`,
            copies : copies
        });
        
    } catch (error) {
        res.status(error.status || 500).json({
            message : error.message 
        });
    }
};

module.exports = {
    getBooks,
    createBook,
    addBookCopy,
    addMultipleBookCopies,
    updateBook,
    deleteBook,
};
