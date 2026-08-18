const Book = require("../models/Book");

const getNextBookCode = async (collegeId) => {
    const lastBook = await Book.findOne({collegeId}).sort({bookCode : -1});

    if (!lastBook) {
        return 1;
    }

    return lastBook.bookCode + 1;
};

module.exports = getNextBookCode;

