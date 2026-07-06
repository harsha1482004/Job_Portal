const Application = require("../models/Application");

exports.applyJob = async (req, res) => {

  try {

    const jobId = req.params.id;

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

    const applications =
      await Application.find({
        job: req.params.id
      })
      .populate("applicant");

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

    const application =
    await Application.findById(
        req.params.id
    );

    application.status =
    req.body.status;

    await application.save();

    res.json({
        success: true,
        application
    });

};