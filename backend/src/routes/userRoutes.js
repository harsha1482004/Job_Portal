const express = require("express");
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

const {testUser, registerUser, getUsers, loginUser, getProfile, uploadResume, updateProfile, getFullProfile} = require("../controllers/userController");

router.get("/test", testUser);

router.post("/register", registerUser);

router.get("/", getUsers);

router.post("/login", loginUser);

router.get("/profile", protect, getProfile);

router.post( "/upload-resume",protect, upload.single("resume"), uploadResume);

router.put("/profile",protect,updateProfile);

router.get("/profile",protect,getFullProfile);

module.exports = router;
