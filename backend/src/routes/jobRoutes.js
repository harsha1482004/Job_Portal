const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const recruiterOnly = require("../middleware/recuiterMiddleware")

const { createJob, getJobs, getSingleJob,
   updateJob, deleteJob, getMyJobs, saveJob, getSavedJobs} = require("../controllers/jobController");

// router.post("/create", protect, createJob);
router.get("/", getJobs);
router.get("/:id", getSingleJob);
router.put("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);
router.post(
  "/create",
  protect,
  recruiterOnly,
  createJob
);
router.get(
    "/my-jobs",
    protect,
    getMyJobs
);

router.post(
    "/save/:id",
    protect,
    saveJob
);

router.get(
    "/saved",
    protect,
    getSavedJobs
);

module.exports = router;