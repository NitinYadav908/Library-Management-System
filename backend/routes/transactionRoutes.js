const router = require("express").Router();
const Transaction = require("../models/Transaction");

// Issue book
router.post("/", async (req, res) => {
  const t = await Transaction.create(req.body);
  res.json(t);
});

// Get transactions
router.get("/", async (req, res) => {
  const t = await Transaction.find();
  res.json(t);
});

module.exports = router;