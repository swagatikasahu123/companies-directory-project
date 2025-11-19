import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
  name: { type: String, required: true },
  industry: String,
  location: String,
  website: String,
  description: String
}, { timestamps: true });

export default mongoose.model("Company", companySchema);
