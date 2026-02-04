const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Farmer = require("./models/FarmerProfileModel"); // correct path

dotenv.config();

// Sample farmers data (update according to schema)
const farmers = [
  {
    name: "Farmer A",
    farmName: "Green Farm",
    description: "Organic vegetables and fruits",
    location: "Village 1",
    user: new mongoose.Types.ObjectId(), // dummy ObjectId for required user
  },
  {
    name: "Farmer B",
    farmName: "Sunny Farm",
    description: "Fresh dairy products",
    location: "Village 2",
    user: new mongoose.Types.ObjectId(),
  },
  {
    name: "Farmer C",
    farmName: "River Farm",
    description: "Seasonal fruits and vegetables",
    location: "Village 3",
    user: new mongoose.Types.ObjectId(),
  },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Database connected");
    await Farmer.deleteMany();
    await Farmer.insertMany(farmers);
    console.log("Sample farmers inserted");
    process.exit();
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
    process.exit(1);
  });
