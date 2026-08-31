const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const {
    getDashboardStats,
    getAllUsers,
    deleteUser,
    getAllJobs
} = require("../controllers/adminController");

router.get("/dashboard", protect, adminOnly, getDashboardStats);

router.get("/users", protect, adminOnly, getAllUsers);

router.delete("/users/:id", protect, adminOnly, deleteUser);

router.get("/jobs", protect, adminOnly, getAllJobs);

module.exports = router;
