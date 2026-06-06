import connectDB from "../../config/db.js";
import Appointment from "../models/Appointment.js";

const formatAppointment = (appointment) => ({
  id: appointment._id.toString(),
  client: appointment.clientName,
  counselor: appointment.counselorName,
  date: appointment.date,
  time: appointment.time,
  status: appointment.status,
});

export async function listAppointments(_req, res) {
  try {
    await connectDB();
    const appointments = await Appointment.find().sort({ date: 1, time: 1 });
    return res.status(200).json({ appointments: appointments.map(formatAppointment) });
  } catch (error) {
    console.error("Failed to load appointments", error);
    return res.status(500).json({ message: "Failed to load appointments" });
  }
}

export async function seedAppointments(req, res) {
  try {
    await connectDB();
    const count = await Appointment.countDocuments();
    if (count > 0) {
      return res.status(200).json({ message: "Appointments already seeded", count });
    }
    const items = [
      { clientName: "Sara Ahmed", counselorName: "Dr. Layla", date: "Today", time: "09:00 AM", status: "Confirmed" },
      { clientName: "Mariam Nasser", counselorName: "Dr. Layla", date: "Today", time: "11:30 AM", status: "Pending" },
      { clientName: "Omar Khaled", counselorName: "Dr. Noah", date: "Today", time: "02:00 PM", status: "Confirmed" },
      { clientName: "Nora Mahmoud", counselorName: "Dr. Noah", date: "Tomorrow", time: "10:00 AM", status: "Confirmed" },
    ];
    const created = await Appointment.insertMany(items);
    return res.status(201).json({ message: "Seeded appointments", count: created.length });
  } catch (error) {
    console.error("Failed to seed appointments", error);
    return res.status(500).json({ message: "Failed to seed appointments" });
  }
}
