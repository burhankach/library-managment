const Book = require("../models/Book");

const generateBookId = require("../utils/bookId");
const getNextBookCode = require("../utils/nextBookCode");
const getNextCopyNo = require("../utils/nextCopyNo");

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
        possibleBook = await Book.findOne({
            collegeId       : collegeId,
            title           : title,
            author          : author.trim(),
            publisher       : publisher.trim(),
            eddition        : edittion || null,
            language        : language.trim()
        });

        if (possibleBook) {
            const error = new Error(
                "A book With This ISBN already exists."
            );

            error.status = 409;

            error.existingBook = existingBook;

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

module.exports = {
    createBook
}