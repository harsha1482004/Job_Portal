const Job = require("../models/Job");
const User = require("../models/User");

exports.createJob = async (req, res) => {

  try {

    const {
      title,
      company,
      location,
      salary,
      description
    } = req.body;

    if (!title || !company || !location || !salary || !description) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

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

        const page = Math.max(parseInt(req.query.page) || 1, 1);
        const limit = Math.max(parseInt(req.query.limit) || 10, 1);

        const filter = {
            title: {
                $regex: keyword,
                $options: "i"
            },
            location: {
              $regex: location,
              $options: "i"
            }
        };

        const total = await Job.countDocuments(filter);

        const jobs = await Job.find(filter)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        res.json({
            success: true,
            jobs,
            page,
            totalPages: Math.max(Math.ceil(total / limit), 1),
            totalJobs: total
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

    const job = await Job.findById(req.params.id).populate(
      "createdBy",
      "name email"
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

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
        message: "Not authorized to update this job"
      });
    }

    const allowedUpdates = [
      "title",
      "company",
      "location",
      "salary",
      "description"
    ];

    allowedUpdates.forEach((field) => {
      if (req.body[field] !== undefined) {
        job[field] = req.body[field];
      }
    });

    await job.save();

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
        message: "Not authorized to delete this job"
      });
    }

    await job.deleteOne();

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
            createdBy: req.user.id
        }).sort({ createdAt: -1 });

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

  try {

    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    const user = await User.findById(req.user.id);

    if (!user.savedJobs.includes(req.params.id)) {
      user.savedJobs.push(req.params.id);
      await user.save();
    }

    res.json({
      success: true,
      message: "Job Saved"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.unsaveJob = async (req, res) => {

  try {

    const user = await User.findById(req.user.id);

    user.savedJobs = user.savedJobs.filter(
      (jobId) => jobId.toString() !== req.params.id
    );

    await user.save();

    res.json({
      success: true,
      message: "Job Removed From Saved"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.getSavedJobs = async (req, res) => {

  try {

    const user = await User.findById(req.user.id).populate("savedJobs");

    res.json({
      success: true,
      jobs: user.savedJobs
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};
