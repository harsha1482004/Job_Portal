const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const recruiterOnly = require("../middleware/recuiterMiddleware");

const {
  createJob,
  getJobs,
  getSingleJob,
  updateJob,
  deleteJob,
  getMyJobs,
  saveJob,
  unsaveJob,
  getSavedJobs
} = require("../controllers/jobController");

// NOTE: specific routes (/my-jobs, /saved, /save/:id) must be declared
// BEFORE the generic "/:id" route, otherwise Express will match
// "/my-jobs" as if "my-jobs" were an :id value and call getSingleJob instead.

router.get("/", getJobs);

router.get("/my-jobs", protect, recruiterOnly, getMyJobs);

router.get("/saved", protect, getSavedJobs);

router.post("/save/:id", protect, saveJob);

router.delete("/save/:id", protect, unsaveJob);

router.post("/create", protect, recruiterOnly, createJob);

router.get("/:id", getSingleJob);

router.put("/:id", protect, updateJob);

router.delete("/:id", protect, deleteJob);

module.exports = router;
