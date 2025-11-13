import express from "express";
import {
  addUser,
  getAllUsers,
  getUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected routes
router.get("/", protect, restrictTo("admin"), getAllUsers);
router.get("/:id", protect, getUser);
router.post("/", protect, restrictTo("admin"), addUser);
router.put("/:id", protect, restrictTo("admin"), updateUser);
router.delete("/:id", protect, restrictTo("admin"), deleteUser);

export default router;
