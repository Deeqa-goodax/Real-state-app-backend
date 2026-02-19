const bcrypt = require("bcrypt");
const User = require("../models/User");
const Register = require("../models/Register");

exports.userRegister = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ name, email, password: hashedPassword, role: "user" });
        await newUser.save();

        res.status(201).json({ message: "User registered successfully " });
    } catch (error) {
        res.status(500).json({ message: "Server error: " + error.message });
    }
};


exports.userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Password incorrect" });
        }

        res.json({
            message: "Login successful ",
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ message: "Server error: " + error.message });
    }
};


exports.adminRegister = async (req, res) => {
    try {
        const { adminName, email, password } = req.body;
        if (!adminName || !email || !password) {
            return res.status(400).json({ message: "All fields required" });
        }

        const existingAdmin = await Register.findOne({ email });
        if (existingAdmin) {
            return res.status(400).json({ message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newAdmin = new Register({ adminName, email, password: hashedPassword });
        await newAdmin.save();

        res.status(201).json({ message: "Admin registered successfully ✅" });
    } catch (error) {
        res.status(500).json({ message: "Server error: " + error.message });
    }
};


exports.adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const admin = await Register.findOne({ email });
        if (!admin) {
            return res.status(404).json({ message: "Admin not found" });
        }

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Password incorrect" });
        }

        res.json({
            message: "Login successful ",
            user: { adminName: admin.adminName, email: admin.email }
        });
    } catch (error) {
        res.status(500).json({ message: "Server error: " + error.message });
    }
};