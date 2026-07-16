const mongoose = require("mongoose");

const providerSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    professions: [{ type: String, required: true }],
    experience: { type: String, default: "" },
    bio: { type: String, default: "" },
    location: { type: String, default: "" },
    languages: [{ type: String }],
    hourlyRate: { type: Number, default: 0 },
    availability: { type: String, default: "" },
    verified: { type: Boolean, default: false },
    rating: { type: Number, default: 0 },
    photo: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Provider", providerSchema);