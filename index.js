const express = require("express");
const mongoose = require("mongoose");

const app = express();

// middleware
app.use(express.urlencoded({ extended: true }));

// static folder serve karayla
app.use(express.static("public"));

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/userdb")
    .then(() => console.log("MongoDB Connected"));

// Model
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});

const User = mongoose.model("User", userSchema);

// Form submit route
app.post("/addUser", async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.send("User Added Successfully");
});

// Server start
app.listen(3000, () => {
    console.log("Server started on port 3000");
});