import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    descPrefix: { type: String, default: null },
    date: { type: String, default: null },
    excerpt: { type: String, default: null },
    content: { type: String, default: null },
    imageUrl: { type: String, default: null },
    href: { type: String, default: null },
    commentsCount: { type: Number, default: 0 },
    tags: [{ type: String }],
  },
  {
    timestamps: false,
    versionKey: false,
  }
);

export default mongoose.models.Post || mongoose.model("Post", postSchema);
