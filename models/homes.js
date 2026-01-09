const mongoose = require("mongoose");
const favorite = require("./favorite");

const homeSchema = new mongoose.Schema({
  houseName: { type: String, required: true },
  location: { type: String, required: true },
  charge: { type: Number, required: true },
  rating: { type: Number, required: true },
  image: { type: String },
});

homeSchema.pre("findOneAndDelete", async function (next) {
  const homeId = this.getQuery()["_id"];
  await favorite.deleteMany({ homeId: homeId });
  next();
});

module.exports = mongoose.model("Home", homeSchema);
