const express = require("express");

const router = express.Router();

const { 
    getBooks,
    createBook,
    addBookCopy,
    addMultipleBookCopies,
    updateBook,
    deleteBook
} = require("../controllers/bookController");

router.get("/",getBooks);
router.post("/", createBook);
router.post("/:bookCode/copies", addBookCopy);
router.post("/:bookCode/copies/bulk", addMultipleBookCopies);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);

module.exports = router;