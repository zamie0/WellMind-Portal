import connectDB from "../../config/db.js";
import User from "../models/User.js";

const publicUser = (user) => ({
  id: user._id.toString(),
  name: user.name || user.email.split("@")[0],
  email: user.email,
  risk: user.riskScore,
  mood: "Unknown",
  counselor: "Unassigned",
  status: user.status === "active" ? "Active" : "Inactive",
});

export async function listUsers(_req, res) {
  try {
    await connectDB();
    const users = await User.find().sort({ createdAt: -1 });
    return res.json({ users: users.map(publicUser) });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to load users" });
  }
}
