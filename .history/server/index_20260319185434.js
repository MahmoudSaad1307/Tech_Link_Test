import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import router from "./routes/productRoutes.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

const PORT = process.env.PORT || 5000;

const connectDB = async () => {
  // We use the long string because it doesn't need to "search" for the cluster
  const MONGO_URI = "mongodb://Malik:Malik20@ac-ibb4ogj-shard-00-00.49odtnt.mongodb.net:27017,ac-ibb4ogj-shard-00-01.49odtnt.mongodb.net:27017,ac-ibb4ogj-shard-00-02.49odtnt.mongodb.net:27017/tech-link?ssl=true&replicaSet=atlas-ibb4ogj-shard-0&authSource=admin";

  try {
  mongoose.connect("mongodb+srv://Malik:Malik20@cluster0.49odtnt.mongodb.net/tech-link?appName=Cluster0", {
  serverSelectionTimeoutMS: 10000,
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => console.log("❌ Connection Error:", err.message));
    console.log(`🚀 Success: App is connected to the database.`);
  } catch (error) {
    console.error(`❌ Connection Error: ${error.message}`);
    process.exit(1);
  }
};

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`App is listening on port ${PORT}`);
    });
  } catch (error) {
    console.error(`Error starting server: ${error.message}`);
    process.exit(1);
  }
};
startServer();
