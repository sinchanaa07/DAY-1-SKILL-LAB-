const dns=require('node:dns');
dns.setServers(['8.8.8.8','1.1.1.1']);
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(express.json());

mongoose.connect("mongodb+srv://sinchanaks005_db_user:hQ8flsxsQ1X3HyfL@cluster0.vvjrovm.mongodb.net/paginationDB?retryWrites=true&w=majority&appName=Cluster0")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

app.use("/students", require("./routes/studentRoute"));

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});