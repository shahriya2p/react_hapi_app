import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log("MongoDB Atlas connected!");
    } catch (err) {
        console.error("MongoDB Atlas Connection Error:", err.message);
        process.exit(1);
    }
}