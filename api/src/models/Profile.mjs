import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    blogOf: { type: String, default: null },
    name: { type: String, required: true },
    bio: { type: String, required: true },
    avatarUrl: { type: String, required: true },
  },
  {
    timestamps: false,
    versionKey: false,
  }
);

export default mongoose.models.Profile || mongoose.model("Profile", profileSchema);
