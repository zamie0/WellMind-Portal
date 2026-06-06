import connectDB from "../config/db.js";
import Appointment from "../models/Appointment.js";
import Alert from "../models/Alert.js";
import Post from "../models/Post.js";

const seedAppointments = async () => {
  const count = await Appointment.countDocuments();
  if (count === 0) {
    await Appointment.insertMany([
      { clientName: "Sara Ahmed", counselorName: "Dr. Layla", date: "Today", time: "09:00 AM", status: "Confirmed" },
      { clientName: "Mariam Nasser", counselorName: "Dr. Layla", date: "Today", time: "11:30 AM", status: "Pending" },
      { clientName: "Omar Khaled", counselorName: "Dr. Noah", date: "Today", time: "02:00 PM", status: "Confirmed" },
      { clientName: "Nora Mahmoud", counselorName: "Dr. Noah", date: "Tomorrow", time: "10:00 AM", status: "Confirmed" },
    ]);
  }
};

const seedAlerts = async () => {
  const count = await Alert.countDocuments();
  if (count === 0) {
    await Alert.insertMany([
      { user: "Nora Mahmoud", severity: "High", reason: "Heart rate spike + low mood", time: "10 min ago" },
      { user: "Sara Ahmed", severity: "High", reason: "Sleep < 4h for 3 days", time: "1 hr ago" },
      { user: "Mariam Nasser", severity: "Medium", reason: "Mood dropped 40%", time: "Today" },
    ]);
  }
};

const seedPosts = async () => {
  const count = await Post.countDocuments();
  if (count === 0) {
    await Post.insertMany([
      { title: "Mindful breathing in 5 minutes", author: "Dr. Layla", likes: 124 },
      { title: "Volunteer: Community walk Saturday", author: "Admin", likes: 88 },
      { title: "Sleep hygiene basics", author: "Dr. Noah", likes: 56 },
    ]);
  }
};

export async function seedPortalData() {
  try {
    await connectDB();
    await Promise.all([seedAppointments(), seedAlerts(), seedPosts()]);
    console.log("Portal seed data complete");
  } catch (error) {
    console.error("Portal seed data error", error);
  }
}
