require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./auth"));

app.get("/", (req, res) => res.send("Table booking API is running"));

app.listen(5000, () => console.log("Server on http://localhost:5000"));