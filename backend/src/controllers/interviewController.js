const Interview = require("../models/Interview");
const Notification = require("../models/Notification");
const Job = require("../models/Job");
const User = require("../models/User");

exports.scheduleInterview =
async (req, res) => {

    try {

        const {
            candidateId,
            jobId,
            date,
            time,
            mode,
            meetingLink
        } = req.body;

        if (!candidateId || !jobId || !date || !time) {
            return res.status(400).json({
                success: false,
                message: "candidateId, jobId, date and time are required"
            });
        }

        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        if (job.createdBy.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You can only schedule interviews for your own job postings"
            });
        }

        const candidate = await User.findById(candidateId);

        if (!candidate) {
            return res.status(404).json({
                success: false,
                message: "Candidate not found"
            });
        }

        const interview =
        await Interview.create({

            candidate: candidateId,
            recruiter: req.user.id,
            job: jobId,
            date,
            time,
            mode,
            meetingLink

        });

        await Notification.create({

            user: candidateId,

            message:
                `Interview scheduled on ${date} at ${time}`

        });

        res.status(201).json({

            success: true,
            message:
            "Interview Scheduled",

            interview

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message:
            error.message

        });

    }

};

exports.getMyInterviews =
async (req, res) => {

    try {

        const interviews =
        await Interview.find({

            candidate:
            req.user.id

        })

        .populate(
            "job",
            "title company"
        )

        .populate(
            "recruiter",
            "name email"
        );

        res.json({

            success: true,

            interviews

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message:
            error.message

        });

    }

};

exports.getRecruiterInterviews =
async (req, res) => {

    try {

        const interviews =
        await Interview.find({

            recruiter:
            req.user.id

        })

        .populate(
            "candidate",
            "name email"
        )

        .populate(
            "job",
            "title"
        );

        res.json({

            success: true,

            interviews

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message:
            error.message

        });

    }

};
