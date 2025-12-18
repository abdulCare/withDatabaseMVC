import mongoose from "mongoose";

const tagSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
  },
  {
    timestamps: false,
    versionKey: false,
  }
);

export default mongoose.models.Tag || mongoose.model("Tag", tagSchema);
