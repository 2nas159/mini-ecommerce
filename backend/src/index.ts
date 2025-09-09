import dotenv from "dotenv";
import express from "express";

// Load environment variables
dotenv.config();
import mongoose from "mongoose";
import userRoute from "./routes/userRoute";
import productRoute from "./routes/productRoute";
import cardRoute from "./routes/cardRoute";
import cors from "cors";

const app = express();
const port = 3001;

app.use(express.json());
app.use(cors());

// MongoDB connection
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    if (!mongoURI) {
      throw new Error("MONGODB_URI is not defined in environment variables");
    }
    
    await mongoose.connect(mongoURI, {
      // These options are no longer needed in newer Mongoose versions but kept for compatibility
    });
    console.log("✅ Connected to MongoDB successfully");
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error);
    process.exit(1); // Exit if database connection fails
  }
};

// Connect to database
connectDB();

app.use("/user", userRoute);
app.use("/products", productRoute);
app.use("/card", cardRoute);

// Basic error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(port, () => {
  console.log(`🚀 Server is running on port ${port}`);
  console.log(`📱 API available at http://localhost:${port}`);
});
