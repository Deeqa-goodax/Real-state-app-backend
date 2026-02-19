const Home = require('../models/Home');
const mongoose = require('mongoose');

exports.addHome = async (req, res, next) => {
    try {
        const { Title, Price, Description, Bedrooms, Bathroom, Size, City } = req.body;
        if (!Title || !Price || !Description || !Bedrooms || !Bathroom || !Size || !City) {
            throw { status: 400, message: "All fields are required" };
        }

        const ImageURL = req.file ? `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}` : null;

        const newHome = new Home({
            Title, Price, Description, Bedrooms, Bathroom, Size, City, Image: ImageURL
        });

        await newHome.save();
        res.status(201).json({ message: "Home added successfully", home: newHome });
    } catch (err) {
        next(err);
    }
};

exports.getHomes = async (req, res, next) => {
    try {
        const homes = await Home.find();
        res.json(homes);
    } catch (err) {
        next(err);
    }
};

exports.updateHome = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { Title, Price, Description, Bedrooms, Bathroom, Size, City } = req.body;

        let updateData = { Title, Price, Description, Bedrooms, Bathroom, Size, City };
        if (req.file) {
            updateData.Image = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
        }

        const home = await Home.findByIdAndUpdate(id, updateData, { new: true });
        if (!home) throw { status: 404, message: "Home not found" };

        res.json({ message: "Home updated successfully", home });
    } catch (err) {
        next(err);
    }
};

exports.deleteHome = async (req, res, next) => {
    try {
        const { id } = req.params;
        const home = await Home.findByIdAndDelete(id);
        if (!home) throw { status: 404, message: "Home not found" };
        res.json({ message: "Home deleted successfully" });
    } catch (err) {
        next(err);
    }
};