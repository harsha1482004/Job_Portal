const Interview = require("../models/Interview");

const Notification = require("../models/Notification");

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

        const interview =
        await Interview.create({

            candidate:
            candidateId,

            recruiter:
            req.user.id,

            job:
            jobId,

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