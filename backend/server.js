const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// routes
app.use("/api/books", require("./routes/bookRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/transactions", require("./routes/transactionRoutes"));

const PORT = 5600;
app.listen(PORT, () => console.log("Server running on port", PORT));