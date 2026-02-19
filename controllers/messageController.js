const Message = require('../models/Message');
const Home = require('../models/Home');
const mongoose = require('mongoose');

exports.contactOwner = async (req, res, next) => {
    try {
        const { homeId, userName, userEmail, userPhone, message } = req.body;
        if (!homeId || !userName || !userEmail || !message) {
            throw { status: 400, message: "All required fields must be filled" };
        }

        const newMessage = new Message({ homeId, userName, userEmail, userPhone, message });
        await newMessage.save();
        res.status(201).json({ success: true, message: "Message sent successfully", data: newMessage });
    } catch (err) {
        next(err);
    }
};

exports.getMessages = async (req, res, next) => {
    try {
        const messages = await Message.find().sort({ date: -1 });
        res.json(messages);
    } catch (err) {
        next(err);
    }
};

exports.getUserMessages = async (req, res, next) => {
    try {
        const { email } = req.query;
        if (!email) throw { status: 400, message: "Email is required" };

        const messages = await Message.find({ userEmail: email }).sort({ date: -1 });
        const userMessages = messages.map(msg => ({
            message: msg.message,
            status: msg.status,
            adminMessage: msg.notifications?.length ? msg.notifications[msg.notifications.length - 1].text : "",
            date: msg.date
        }));

        res.json(userMessages);
    } catch (err) {
        next(err);
    }
};

exports.updateMessageStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body; 
        const message = await Message.findByIdAndUpdate(
            id,
            {
                status,
                $push: { notifications: { text: `Your message has been ${status}`, status, date: new Date() } }
            },
            { new: true }
        );
        if (!message) throw { status: 404, message: "Message not found" };

        res.json({ success: true, message });
    } catch (err) {
        next(err);
    }
};

exports.deleteMessage = async (req, res, next) => {
    try {
        const { id } = req.params;
        const message = await Message.findByIdAndDelete(id);
        if (!message) throw { status: 404, message: "Message not found" };
        res.json({ success: true, message: "Message deleted successfully" });
    } catch (err) {
        next(err);
    }
};

exports.getHomesWithMessages = async (req, res, next) => {
    try {
        const homes = await Home.find();
        const report = await Promise.all(
            homes.map(async (home) => {
                const messages = await Message.find({ homeId: home._id });
                return {
                    homeId: home._id,
                    title: home.Title,
                    price: home.Price,
                    city: home.City,
                    totalMessages: messages.length,
                    messages: messages.map(msg => ({
                        userName: msg.userName,
                        userEmail: msg.userEmail,
                        userPhone: msg.userPhone,
                        message: msg.message,
                        status: msg.status,
                        date: msg.date,
                    })),
                };
            })
        );
        res.json(report);
    } catch (err) {
        next(err);
    }
};
