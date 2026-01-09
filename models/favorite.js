const mongoose = require("mongoose");

const favHomeSchema = new mongoose.Schema({
  homeId: {
    type: mongoose.Schema.Types.String,
    ref: "Home",
    required: true,
    unique: true,
  },
});

module.exports = mongoose.model("favHome", favHomeSchema);
