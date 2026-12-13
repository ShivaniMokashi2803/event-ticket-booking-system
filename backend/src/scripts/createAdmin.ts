
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User";

dotenv.config();

const createAdmin = async (): Promise<void> => {
  try {
    console.log("Starting admin setup...");

    const mongoURI = process.env.MONGODB_URI;
    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();
    const password = process.env.ADMIN_PASSWORD;

    if (!mongoURI || !name || !email || !password) {
      throw new Error("Admin environment variables are missing. Check backend/.env");
    }

    if (password.length < 8) {
      throw new Error("Admin password must contain at least 8 characters.");
    }

    console.log("Connecting to MongoDB...");

    await mongoose.connect(mongoURI);

    console.log("Connected to MongoDB.");

    const hashedPassword = await bcrypt.hash(password, 10);

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      existingUser.name = name;
      existingUser.password = hashedPassword;
      existingUser.role = "admin";
      await existingUser.save();

      console.log("Existing account successfully updated to admin.");
    } else {
      await User.create({
        name,
        email,
        password: hashedPassword,
        role: "admin",
      });

      console.log("Admin account created successfully.");
    }
  } catch (error) {
    console.error("Admin setup failed:", error);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
    console.log("Admin setup finished.");
  }
};

createAdmin();
