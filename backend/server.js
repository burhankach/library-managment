
// Gets the packages
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

// Routes for the APIs 
const libraryRoutes = require("./routes/libraryRoutes");
const userRoutes = require("./routes/userRoutes");
const bookRoutes = require("./routes/bookRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

// Read .env
dotenv.config();

// Creates Express Server 
const app = express();

// Allows CORS & JSON
app.use(cors());
app.use(express.json());

// Creates "/" API 
app.get("/",(req, res) => {
    res.send("Library API Running ... ");
});

// Creating APIs for the CURD
// Read operations
app.use("/api/libraries", libraryRoutes);
app.use("/api/users", userRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/transactions", transactionRoutes);


// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => {           // If connected -- Start Server
    console.log("MongoDB Connected");
    app.listen(process.env.PORT, () => {
        console.log(`Server running on port ${process.env.PORT}`);
        
    }); 
})
.catch((err) => {       // If connection error
    console.log(err);
});

