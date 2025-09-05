import mongoose from "mongoose";

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: String,
  altPhone: String,
  email: String,
  altEmail: String,
  status: { type: String, enum: ["New", "Qualified", "Follow-Up", "Converted"], default: "New" },
  qualification: String,
  interest: String,
  source: String,
  assignedTo: String,
  jobInterest: String,
  state: String,
  city: String,
  passoutYear: String,
  heardFrom: String,
}, { timestamps: true });

export default mongoose.models.Lead || mongoose.model("Lead", leadSchema);
