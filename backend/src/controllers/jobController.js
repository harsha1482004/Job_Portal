const Job = require("../models/Job");

exports.createJob = async (req, res) => {

  try {

    const {
      title,
      company,
      location,
      salary,
      description
    } = req.body;

    const job = await Job.create({
      title,
      company,
      location,
      salary,
      description,
      createdBy: req.user.id
    });

    res.status(201).json({
      success: true,
      message: "Job Created Successfully",
      job
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.getJobs = async (req, res) => {

    try {

        const keyword = req.query.keyword || "";
        const location = req.query.location || "";

        const jobs = await Job.find({
            title: {
                $regex: keyword,
                $options: "i"
            },
            location: {
              $regex: location,
              $options: "i"
            }
        }).sort({ salary: -1 });

        res.json({
            success: true,
            jobs
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

exports.getSingleJob = async (req, res) => {

  try {

    const job = await Job.findById(req.params.id);

    res.json({
      success: true,
      job
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.updateJob = async (req, res) => {

  try {

    const job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      message: "Job Updated",
      job
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.deleteJob = async (req, res) => {

  try {

    await Job.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Job Deleted"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.getMyJobs = async (req, res) => {

    try {

        const jobs = await Job.find({
            recruiter: req.user.id
        });

        res.json({
            success: true,
            jobs
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

exports.saveJob = async (req, res) => {

    const user = await User.findById(
        req.user.id
    );

    if (
        !user.savedJobs.includes(
            req.params.id
        )
    ) {
        user.savedJobs.push(
            req.params.id
        );
    }

    await user.save();

    res.json({
        success: true,
        message: "Job Saved"
    });

};

exports.getSavedJobs = async (
    req,
    res
) => {

    const user = await User.findById(
        req.user.id
    ).populate("savedJobs");

    res.json({
        success: true,
        jobs: user.savedJobs
    });

};