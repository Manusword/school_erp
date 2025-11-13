import {
  createUser,
  getUserByEmail,
  getAllUsersModel,
  getUserById,
  updateUserById,
  deleteUserById,
} from "../models/userModel.js";
import { hashPassword } from "../utils/hashPassword.js";

// ===================== GET ALL USERS =====================
export const getAllUsers = async (req, res) => {
  try {
    const users = await getAllUsersModel();
    res.status(200).json(users);
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===================== GET USER BY ID =====================
export const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await getUserById(id);

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json(user);
  } catch (err) {
    console.error("Error fetching user:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ===================== CREATE USER =====================
export const addUser = async (req, res) => {
  try {
    const { role, name, email, password, mobile, active, school_id } = req.body;

    if (!role || !name || !email || !password)
      return res.status(400).json({ message: "Missing required fields" });

    const validRoles = ["admin", "teacher", "student", "parent", "account"];
    if (!validRoles.includes(role))
      return res.status(400).json({ message: "Invalid role" });

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email))
      return res.status(400).json({ message: "Invalid email format" });

    const existingUser = await getUserByEmail(email);
    if (existingUser)
      return res.status(409).json({ message: "Email already exists" });

    const hashedPassword = await hashPassword(password);

    const userId = await createUser({
      role,
      name,
      email,
      password: hashedPassword,
      mobile,
      active,
      school_id,
    });

    res.status(201).json({ message: "User created successfully", userId });
  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ===================== UPDATE USER =====================
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { role, name, email, password, mobile, active, school_id } = req.body;

    const user = await getUserById(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    let hashedPassword = user.password;
    if (password) hashedPassword = await hashPassword(password);

    const updated = await updateUserById(id, {
      role,
      name,
      email,
      password: hashedPassword,
      mobile,
      active,
      school_id,
    });

    if (updated)
      res.status(200).json({ message: "User updated successfully" });
    else res.status(400).json({ message: "Failed to update user" });
  } catch (err) {
    console.error("Error updating user:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ===================== DELETE USER =====================
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await getUserById(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    await deleteUserById(id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    console.error("Error deleting user:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
