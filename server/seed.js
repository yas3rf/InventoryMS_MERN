import bcrypt from "bcrypt";
import User from "./models/User.js";
import connectDB from "./db/connection.js";

const registerAdmin = async () => {
  try {
    await connectDB();
    const hashedPassword = await bcrypt.hash("admin", 10);
    const newUser = new User({
      name: "admin",
      email: "admin@email.com",
      password: hashedPassword,
      role: "admin",
      address: "Admin Address",
    });
    await newUser.save();
    console.log("Admin user registered successfully");
  } catch (error) {
    console.error("Error registering admin user:", error);
  }
};
registerAdmin();
