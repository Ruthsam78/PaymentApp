const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/paymentapp");

const User = require("./user");

app.post("/api/login", async (req, res) => {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password || !phone) {
        return res.status(400).json({ success: false, message: "All fields required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(409).json({ success: false, message: "User already exists" });
    }

    const user = new User({ name, email, password, phone });
    await user.save();

    res.status(201).json({
        success: true,
        message: "User stored successfully"
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
