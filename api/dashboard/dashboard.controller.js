import connectDB from "../../config/db.js";
import Appointment from "../models/Appointment.js";
import Alert from "../models/Alert.js";
import User from "../models/User.js";
import Counselor from "../models/Counselor.js";

const moodTrend = [
  { day: "Mon", mood: 6, sleep: 7.2, heart: 72 },
  { day: "Tue", mood: 7, sleep: 6.8, heart: 75 },
  { day: "Wed", mood: 5, sleep: 5.5, heart: 80 },
  { day: "Thu", mood: 8, sleep: 7.8, heart: 70 },
  { day: "Fri", mood: 7, sleep: 7.1, heart: 73 },
  { day: "Sat", mood: 9, sleep: 8.4, heart: 68 },
  { day: "Sun", mood: 8, sleep: 8.0, heart: 71 },
];

export async function getDashboardData(_req, res) {
  try {
    await connectDB();

    const usersCount = await User.countDocuments({ status: "active" });
    const counselorsCount = await Counselor.countDocuments();
    const appointmentsToday = await Appointment.countDocuments({ date: "Today" });
    const highRiskAlerts = await Alert.countDocuments({ severity: "High" });

    return res.status(200).json({
      moodTrend,
      stats: {
        totalUsers: usersCount,
        totalCounselors: counselorsCount,
        appointmentsToday,
        highRiskAlerts,
      },
    });
  } catch (error) {
    console.error("Failed to load dashboard data", error);
    return res.status(500).json({ message: "Failed to load dashboard data" });
  }
}
