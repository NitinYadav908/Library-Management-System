const router = require("express").Router();
const User = require("../models/user");
const bcrypt = require("bcryptjs");

// Register
router.post("/register", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);
  const user = await User.create({ ...req.body, password: hashed });
  res.json(user);
});

// Login
router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.json({ msg: "User not found" });

  const match = await bcrypt.compare(req.body.password, user.password);
  if (!match) return res.json({ msg: "Wrong password" });

  res.json({ msg: "Login success", user });
});


// LOGOUT
router.post("/logout", (req, res) => {
  res.json({ msg: "Logout successful" });
});

module.exports = router;