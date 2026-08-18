const mongoose = require("mongoose");

const librarySchema = new mongoose.Schema({
    _id         : Number,
    collegeName : String,
    address     : String,
    phone       : String,
    email       : String,
    status      : String
});

const Library = mongoose.model("Library", librarySchema);

module.exports = Library;

