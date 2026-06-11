const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
    family: 4
})
.then(() => {
    console.log("MongoDB Connected");
})
.catch(err => console.log(err));

app.use("/api/students", require("./routes/studentRoutes"));

app.listen(5000, () => {
    console.log("Server running on port 5000");
});