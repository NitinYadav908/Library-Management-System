const router = require("express").Router();
const Book = require("../models/Book");

// ADD BOOK
router.post("/addBook", async (req, res) => {
  const book = await Book.create(req.body);
  res.json(book);
});

// GET ALL BOOKS
router.get("/loadBooks", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// DELETE BOOK
router.delete("/deleteBook/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ msg: "Book deleted" });
});


router.put("/issue/:id", async (req, res) => {
  const { issuedBy } = req.body;

  const book = await Book.findByIdAndUpdate(
    req.params.id,
    { issued: true, issuedBy },
    { new: true }
  );

  res.json(book);
});
router.put("/return/:id", async (req, res) => {
  const book = await Book.findByIdAndUpdate(
    req.params.id,
    { issued: false, issuedBy: "" },
    { new: true }
  );

  res.json(book);
});

module.exports = router;