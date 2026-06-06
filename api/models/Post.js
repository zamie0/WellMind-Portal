import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    likes: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true },
);

export default mongoose.models.Post || mongoose.model("Post", postSchema);
