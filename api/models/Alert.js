import mongoose from "mongoose";

const alertSchema = new mongoose.Schema(
  {
    user: { type: String, required: true, trim: true },
    severity: { type: String, enum: ["High", "Medium", "Low"], default: "Medium" },
    reason: { type: String, required: true, trim: true },
    time: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);

export default mongoose.models.Alert || mongoose.model("Alert", alertSchema);
