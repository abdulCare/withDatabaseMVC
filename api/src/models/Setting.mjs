import mongoose from "mongoose";

const settingSchema = new mongoose.Schema(
  {
    postsPerPage: { type: Number, required: true },
    defaultTag: { type: String, default: null },
  },
  {
    timestamps: false,
    versionKey: false,
  }
);

export default mongoose.models.Setting || mongoose.model("Setting", settingSchema);
