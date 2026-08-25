const Book = require("../models/Book");

const generateBookId    = require("../utils/bookId");
const getNextBookCode   = require("../utils/nextBookCode");
const getNextCopyNo     = require("../utils/nextCopyNo");
const findExistingBook  = require("../utils/findExistingBook")

// Creating a new book 
const createBook = async(data) => {

    const {
        collegeId,
        rackNo,
        title,
        author,
        publisher,
        isbn,
        edition,
        category,
        language,
        price,
        purchaseDate,
        status
    } = data;

    // 1. Check ISBN
    if (isbn && isbn.trim() !== "") {
        const existingBook = await Book.findOne({
            collegeId   : collegeId,
            isbn        : isbn.trim()
        });

        if (existingBook) {
            const error = new Error(
                "A book With This ISBN already exists."
            );

            error.status = 409;

            error.existingBook = existingBook;

            throw error;
        }
    }

    // 2. If no ISBN, check title/author/publisher/etc.

    if (!isbn || isbn.trim() === "") {
        const possibleBook = await Book.findOne({
            collegeId       : collegeId,
            title           : title,
            author          : author.trim(),
            publisher       : publisher.trim(),
            edition         : edition || null,
            language        : language.trim()
        });

        if (possibleBook) {
            const error = new Error(
                "A similar book already exists"
            );

            error.status = 409;

            error.existingBook = possibleBook;

            throw error;            
        }
    }

    // 3. Generate a new book

    const bookCode = await getNextBookCode(collegeId);

    // 4. First Copy

    const copyNo = 1;

    // 5. Generate book ID

    const bookId = generateBookId(
        collegeId,
        bookCode,
        copyNo
    );

    // 6. Create Book
    const book = await Book.create({
        _id : bookId,
        collegeId : collegeId,
        bookCode : bookCode,
        copyNo : copyNo,
        rackNo: rackNo,
        title: title,
        author: author,
        publisher: publisher,
        isbn: isbn || null,
        edition: edition || null,
        category: category,
        language: language,
        price: price,
        purchaseDate: purchaseDate,
        status: status || "Available"
    });

    // 7. return Book
    return book;
};

// Adding copies of existing book
const addBookCopy = async(data) => {

    const {
        collegeId,
        bookCode,
        rackNo,
        price,
        purchaseDate
    } = data;

    // Find The existing Book
    const existingBook = await Book.findOne({
        collegeId : collegeId,
        bookCode : bookCode
    });
    
    if (!existingBook) {
        const error = new Error(
            "Book not found. Cannot add copy."
        );
        error.status = 404;
        throw error;
    }

    // Find next copy number 
    const copyNo = await getNextCopyNo(
        collegeId,
        bookCode
    );

    // Generate permanent ID 
    const bookId = generateBookId(
        collegeId,
        bookCode,
        copyNo
    );

    // Creating new copy using the existing book's information
    const newCopy = await Book.create({
        _id: bookId,

        collegeId: collegeId,

        bookCode: bookCode,

        copyNo: copyNo,

        rackNo: rackNo,

        title: existingBook.title,

        author: existingBook.author,

        publisher: existingBook.publisher,

        isbn: existingBook.isbn,

        edition: existingBook.edition,

        category: existingBook.category,

        language: existingBook.language,

        price: price ?? existingBook.price,

        purchaseDate: purchaseDate ?? existingBook.purchaseDate,

        status: "Available"
    });
    return newCopy;
}

// Adding Multiple Books at once 
const addMultipleBookCopies = async (data) => {

    const {
        collegeId,
        bookCode,
        quantity,
        rackNo,
        price,
        purchaseDate
    } = data;

    // 1. Validate quantity

    if (quantity === undefined || quantity === null || !Number.isInteger(Number(quantity)) || Number(quantity) < 1 ) {
        const error = new Error(
            "Quantity must be a whole number greater than 0."
        );

        error.status = 400;

        throw error;
    }

    const quantityNumber = Number(quantity);

    // 2. Finding the existing book
    const existingBook = await Book.findOne({
        collegeId : collegeId,
        bookCode : bookCode
    });

    if (!existingBook) {
        const error = new Error(
            "Book not found, Cannot add copies."
        );

        error.status = 400;

        throw error;
    }

    // 3. Find the next copy number 
    const lastCopy = await Book.findOne({
        collegeId : collegeId,
        bookCode : bookCode
    }).sort({
        copyNo : -1
    });

    let nextCopyNo = lastCopy ? lastCopy.copyNo + 1 : 1;

    // 4.  Create Copies 

    const copies = [];

    for (let i = 0; i < quantityNumber; i++) {
        const copyNo = nextCopyNo + i;

        const bookId = generateBookId(
            collegeId,
            bookCode,
            copyNo
        );

        copies.push({
            _id: bookId,

            collegeId: collegeId,

            bookCode: bookCode,

            copyNo: copyNo,

            rackNo: rackNo,

            title: existingBook.title,

            author: existingBook.author,

            publisher: existingBook.publisher,

            isbn: existingBook.isbn,

            edition: existingBook.edition,

            category: existingBook.category,

            language: existingBook.language,

            price: price ?? existingBook.price,

            purchaseDate: purchaseDate ?? existingBook.purchaseDate,

            status: "Available"
        });
    }
    const createdCopies = await Book.insertMany(copies);
    return createdCopies;
}

module.exports = {
    createBook,
    addBookCopy,
    addMultipleBookCopies
}