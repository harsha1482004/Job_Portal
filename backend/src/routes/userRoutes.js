const express = require("express");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

const {
  testUser,
  registerUser,
  getUsers,
  loginUser,
  uploadResume,
  updateProfile,
  getFullProfile
} = require("../controllers/userController");

router.get("/test", testUser);

router.post("/register", registerUser);

// Admin-only: list all users (passwords excluded in controller)
router.get("/", protect, adminOnly, getUsers);

router.post("/login", loginUser);

// NOTE: previously there were two "GET /profile" routes registered.
// Express only ever calls the first matching handler, so the second
// (getFullProfile, which returns the complete user document) was dead
// code and the frontend Profile page only ever got the bare JWT payload.
router.get("/profile", protect, getFullProfile);

router.post("/upload-resume", protect, upload.single("resume"), uploadResume);

router.put("/profile", protect, updateProfile);

module.exports = router;
