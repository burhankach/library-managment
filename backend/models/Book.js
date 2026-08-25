const mongoose = require("mongoose")

const bookSchema =  new mongoose.Schema({
    _id: {
        type        : String,
    },

    collegeId: {
        type        : Number,
        required    : true
    },

    bookCode:  {
        type        : Number,
        required    : true,
        min         : 1
    },

    copyNo: {
        type        : Number,
        required    : true,
        min         : 1
    },

    rackNo: {
        type        : Number,
        required    : true,
        min         : 1
    },

    title: {
        type        : String,
        required    : true,
        trim        : true
    },

    author: {
        type        : String,
        required    : true,
        trim        : true
    },

    publisher: {
        type        : String,
        required    : true,
        trim        : true
    },

    isbn: {
        type        : String,
        trim        : true,
        default     : null
    },

    edition: {
        type        : String,
        trim        : true,
        default     : null
    },

    category: {
        type        : String,
        required    : true,
        trim        : true
    },

    language: {
        type        : String,
        required    : true,
        trim        : true
    },

    price: {
        type        : Number,
        required    : true,
        min         : 0
    },

    purchaseDate: {
        type        : String,
        required    : true
    },

    status: {
        type        : String,
        enum        : ["Available", "Issued", "Lost", "Damaged", "Withdrawn"],
        default     : "Available"
    }
});

bookSchema.index(
    {
        collegeId : 1,
        bookCode : 1,
        copyNo : 1
    },
    {
        unique : true
    }
);

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;

