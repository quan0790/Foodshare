import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  imageUrl: String,
  location: String,
  expiryDate: Date,
  donor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  isClaimed: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model("Food", foodSchema);
