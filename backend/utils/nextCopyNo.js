const Book = require("../models/Book");

const getNextCopyNo = async (collegeId, bookCode) => {
    const lastCopy = await Book.findOne({
        collegeId : collegeId,
        bookCode : bookCode
    }).sort({ copyNo : -1 });

    if (!lastCopy) {
        return 1;
    }

    return lastCopy.copyNo + 1;
};

module.exports = getNextCopyNo;

