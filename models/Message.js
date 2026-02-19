const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  homeId: { type: String, required: true },
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  userPhone: { type: String },
  message: { type: String, required: true },
  date: { type: Date, default: Date.now },
  status: { type: String, default: "pending" },
  notifications: [
    {
      text: { type: String },
      date: { type: Date, default: Date.now },
      status: { type: String }
    }
  ]
});

module.exports = mongoose.model("Message", MessageSchema);
