const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  applyJob, getMyApplications, getApplicants, updateStatus
} = require("../controllers/applicationController");

router.post("/apply/:id", protect, applyJob);

router.get("/my-applications", protect, getMyApplications);

router.get("/applicants/:id",protect,getApplicants);

router.put(
    "/:id/status",
    protect,
    updateStatus
);

module.exports = router;