const Application = require("../models/Application");
const Job = require("../models/Job");

const VALID_STATUSES = ["Pending", "Accepted", "Rejected"];

exports.applyJob = async (req, res) => {

  try {

    const jobId = req.params.id;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    const alreadyApplied =
      await Application.findOne({
        job: jobId,
        applicant: req.user.id
      });

    if (alreadyApplied) {

      return res.status(400).json({
        success: false,
        message: "Already Applied"
      });

    }

    const application =
      await Application.create({
        job: jobId,
        applicant: req.user.id
      });

    res.status(201).json({
      success: true,
      message: "Application Submitted",
      application
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.getMyApplications =
  async (req, res) => {

  try {

    const applications =
      await Application.find({
        applicant: req.user.id
      })
      .populate("job");

    res.json({
      success: true,
      applications
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.getApplicants =
  async (req, res) => {

  try {

    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    if (
      job.createdBy.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to view applicants for this job"
      });
    }

    const applications =
      await Application.find({
        job: req.params.id
      })
      .populate("applicant", "-password");

    res.json({
      success: true,
      applications
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.updateStatus =
async (req, res) => {

  try {

    const { status } = req.body;

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value"
      });
    }

    const application =
      await Application.findById(req.params.id)
        .populate("job");

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    if (
      application.job.createdBy.toString() !== req.user.id &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this application"
      });
    }

    application.status = status;

    await application.save();

    res.json({
      success: true,
      application
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};
