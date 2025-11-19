import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import Company from "./models/Company.js";

dotenv.config();

const sample = [
  { name: "AstraTech", industry: "IT", location: "Bangalore", website: "", description: "Cloud company" },
  { name: "CareWell Health", industry: "Health", location: "Hyderabad", description: "Healthcare startup" },
  { name: "Bright Finance", industry: "Finance", location: "Mumbai", description: "Fintech platform" }
  // add more...
];

const seedData = async () => {
  await connectDB();
  await Company.deleteMany({});
  await Company.insertMany(sample);
  console.log("Inserted sample companies");
  process.exit();
};

seedData();
