import connectDB from "../../config/db.js";
import Counselor from "../models/Counselor.js";
import { hashPassword, verifyPassword } from "../utils/password.js";

const publicCounselor = (counselor) => ({
  id: counselor._id.toString(),
  email: counselor.email,
  role: "counselor",
  name: counselor.displayName,
  displayName: counselor.displayName,
  fullName: counselor.fullName,
  specializations: counselor.specializations,
  bio: counselor.bio,
  availability: counselor.availability,
  rating: counselor.rating,
  status: counselor.status,
  isVerified: counselor.isVerified,
  certificateUrl: counselor.certificateUrl,
  createdAt: counselor.createdAt,
});

export async function createCounselor(req, res) {
  try {
    await connectDB();
    const { email, password, displayName, fullName, specializations, bio, certificateUrl } = req.body;

    const normalizedEmail = String(email || "").toLowerCase().trim();
    const name = String(displayName || fullName || "").trim();

    if (!normalizedEmail || !password || !name) {
      return res.status(400).json({ message: "Email, password, and name are required" });
    }

    if (String(password).length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const existing = await Counselor.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ message: "Counselor email already exists" });
    }

    // Handle specializations - can be array or comma-separated string
    let parsedSpecializations = [];
    if (Array.isArray(specializations)) {
      parsedSpecializations = specializations.filter(Boolean);
    } else if (typeof specializations === "string" && specializations.trim()) {
      parsedSpecializations = specializations
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }

    const counselor = await Counselor.create({
      email: normalizedEmail,
      passwordHash: hashPassword(password),
      displayName: name,
      fullName: String(fullName || name).trim(),
      specializations: parsedSpecializations,
      bio: String(bio || ""),
      status: "pending",
      isVerified: false,
      createdByAdmin: false,
      certificateUrl: certificateUrl || null,
    });

    return res.status(201).json({ counselor: publicCounselor(counselor) });
  } catch (error) {
    console.error("Error creating counselor:", error);
    return res.status(500).json({ message: "Counselor creation failed" });
  }
}

export async function loginCounselor(req, res) {
  try {
    await connectDB();
    const { email, password } = req.body;
    const counselor = await Counselor.findOne({ email: String(email || "").toLowerCase().trim() });

    if (!counselor || !verifyPassword(password, counselor.passwordHash)) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (counselor.status !== "approved") {
      return res.status(403).json({ message: "Counselor account is not approved yet" });
    }

    return res.json({ counselor: publicCounselor(counselor) });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Counselor login failed" });
  }
}

export async function listCounselors(_req, res) {
  try {
    await connectDB();
    const counselors = await Counselor.find().sort({ createdAt: -1 });
    return res.json({ counselors: counselors.map(publicCounselor) });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to load counselors" });
  }
}

export async function approveCounselor(req, res) {
  try {
    await connectDB();
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Counselor ID is required" });
    }

    const counselor = await Counselor.findByIdAndUpdate(
      id,
      { status: "approved", isVerified: true },
      { new: true }
    );

    if (!counselor) {
      return res.status(404).json({ message: "Counselor not found" });
    }

    return res.json({ counselor: publicCounselor(counselor) });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to approve counselor" });
  }
}

export async function rejectCounselor(req, res) {
  try {
    await connectDB();
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Counselor ID is required" });
    }

    const counselor = await Counselor.findByIdAndUpdate(
      id,
      { status: "rejected", isVerified: false },
      { new: true }
    );

    if (!counselor) {
      return res.status(404).json({ message: "Counselor not found" });
    }

    return res.json({ counselor: publicCounselor(counselor) });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to reject counselor" });
  }
}
