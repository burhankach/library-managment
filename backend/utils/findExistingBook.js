const  Book = require("../models/Book");

const findExistingBook = async (data) => {
    const {
        collegeId,
        isbn,
        title,
        author,
        publisher,
        edition,
        language
    } = data;

    // 1. Search with isbn 
    if (isbn) {
        const bookByISBN = await Book.findOne({
            collegeId : collegeId,
            isbn : isbn
        });

        if (bookByISBN) {
            return {
                type : "ISBN",
                book : bookByISBN
            };
        }
    }

    // 2. Metadata search 
    const bookByDetails = await Book.findOne({
        collegeId: collegeId,
        title: title,
        author: author,
        publisher: publisher,
        edition: edition ?? null,
        language: language
    });

    if (bookByDetails) {
        return {
            type: "DETAILS",
            book: bookByDetails
        };
    }

    // 3. Nothing found 
    return null;

};

module.exports = findExistingBook;
