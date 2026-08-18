const mongoose = require("mongoose")

const transactionSchema = new mongoose.Schema({
    _id: String,
    bookId: String,
    userId: String,
    issueDate: String,
    dueDate: String,
    returnDate: String,
    issuedBy: String,
    returnedBy: String,
    fine: Number,
    status: String
})

const Transaction = mongoose.model("Transaction", transactionSchema);

module.exports = Transaction;
