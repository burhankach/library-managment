const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    __id        : String,
    collegeId   : Number,
    studentId   : Number,
    name        : String,
    role        : String,
    department  : String,
    year        : Number,
    phone       : String,
    email       : String,
    password    : String,
    status      : String,

});

const User = mongoose.model("User", userSchema);

module.exports = User;
