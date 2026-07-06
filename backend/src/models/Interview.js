const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
{
    candidate: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    recruiter: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    job: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job",
        required: true
    },

    date: {
        type: String,
        required: true
    },

    time: {
        type: String,
        required: true
    },

    mode: {
        type: String,
        enum: ["Online", "Offline"],
        default: "Online"
    },

    meetingLink: {
        type: String,
        default: ""
    },

    status: {
        type: String,
        enum: [
            "Scheduled",
            "Completed",
            "Cancelled"
        ],
        default: "Scheduled"
    }

},
{
    timestamps: true
}
);

module.exports =
mongoose.model(
    "Interview",
    interviewSchema
);