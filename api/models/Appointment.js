import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true, trim: true },
    counselorName: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    time: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["Confirmed", "Pending", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true },
);

export default mongoose.models.Appointment || mongoose.model("Appointment", appointmentSchema);
