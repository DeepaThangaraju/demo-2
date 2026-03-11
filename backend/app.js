const express = require("express");
const connectDb = require("./config/connectDB");
const studentsRoutes = require("./routes/studentRoutes");
const cors = require("cors");
require("dotenv").config();

const app = express();

const port = 5000;
const url = process.env.mongo_uri;
app.use(express.json());
app.use(cors());
connectDb(url);

app.use("/api/students", studentsRoutes);

app.listen(port, () => {
    console.log("Server connected in",port)
})