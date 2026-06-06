import connectDB from "../../config/db.js";
import Alert from "../models/Alert.js";

const formatAlert = (alert) => ({
  id: alert._id.toString(),
  user: alert.user,
  severity: alert.severity,
  reason: alert.reason,
  time: alert.time,
});

export async function listAlerts(_req, res) {
  try {
    await connectDB();
    const alerts = await Alert.find().sort({ createdAt: -1 });
    return res.status(200).json({ alerts: alerts.map(formatAlert) });
  } catch (error) {
    console.error("Failed to load alerts", error);
    return res.status(500).json({ message: "Failed to load alerts" });
  }
}

export async function seedAlerts(req, res) {
  try {
    await connectDB();
    const count = await Alert.countDocuments();
    if (count > 0) {
      return res.status(200).json({ message: "Alerts already seeded", count });
    }
    const items = [
      { user: "Nora Mahmoud", severity: "High", reason: "Heart rate spike + low mood", time: "10 min ago" },
      { user: "Sara Ahmed", severity: "High", reason: "Sleep < 4h for 3 days", time: "1 hr ago" },
      { user: "Mariam Nasser", severity: "Medium", reason: "Mood dropped 40%", time: "Today" },
    ];
    const created = await Alert.insertMany(items);
    return res.status(201).json({ message: "Seeded alerts", count: created.length });
  } catch (error) {
    console.error("Failed to seed alerts", error);
    return res.status(500).json({ message: "Failed to seed alerts" });
  }
}
