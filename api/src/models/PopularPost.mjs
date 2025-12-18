import mongoose from "mongoose";

const popularPostSchema = new mongoose.Schema(
  {
    postId: { type: String, required: true },
    name: { type: String, required: true },
    sub: { type: String, required: true },
    thumbUrl: { type: String, required: true },
  },
  {
    timestamps: false,
    versionKey: false,
  }
);

export default mongoose.models.PopularPost || mongoose.model("PopularPost", popularPostSchema);
