import connectDB from "../../config/db.js";
import Post from "../models/Post.js";

const formatPost = (post) => ({
  id: post._id.toString(),
  title: post.title,
  author: post.author,
  likes: post.likes,
});

export async function listPosts(_req, res) {
  try {
    await connectDB();
    const posts = await Post.find().sort({ createdAt: -1 });
    return res.status(200).json({ posts: posts.map(formatPost) });
  } catch (error) {
    console.error("Failed to load posts", error);
    return res.status(500).json({ message: "Failed to load posts" });
  }
}

export async function seedPosts(req, res) {
  try {
    await connectDB();
    const count = await Post.countDocuments();
    if (count > 0) {
      return res.status(200).json({ message: "Posts already seeded", count });
    }
    const items = [
      { title: "Mindful breathing in 5 minutes", author: "Dr. Layla", likes: 124 },
      { title: "Volunteer: Community walk Saturday", author: "Admin", likes: 88 },
      { title: "Sleep hygiene basics", author: "Dr. Noah", likes: 56 },
    ];
    const created = await Post.insertMany(items);
    return res.status(201).json({ message: "Seeded posts", count: created.length });
  } catch (error) {
    console.error("Failed to seed posts", error);
    return res.status(500).json({ message: "Failed to seed posts" });
  }
}
