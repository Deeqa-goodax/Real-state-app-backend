const mongoose = require("mongoose");

const HomeSchema = new mongoose.Schema({
  Title: {
    type: String,
    required: true
  },
  Price: {
    type: Number,
    required: true
  },
  Description: {
    type: String,
    required: true
  },
  Bedrooms: {
    type: String,
    required: true
  },
  Bathroom: {
    type: String,
    required: true
  },
  Size: {
    type: Number,
    required: true
  },
  City: {             
    type: String,
    required: true,
    enum: ["Mogadishu", "Hargeysa", "Bosaso"]
  },
  Image: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model("Home", HomeSchema);
