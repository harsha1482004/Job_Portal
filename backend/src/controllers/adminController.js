const User = require("../models/User");
const Job = require("../models/Job");
const Application = require("../models/Application");

exports.getDashboardStats =
async (req, res) => {

    try {

        const totalUsers =
            await User.countDocuments();

        const totalJobs =
            await Job.countDocuments();

        const totalApplications =
            await Application.countDocuments();

        res.json({
            success: true,
            totalUsers,
            totalJobs,
            totalApplications
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Admin: list every user (passwords excluded)
exports.getAllUsers = async (req, res) => {

    try {

        const users = await User.find()
            .select("-password")
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            users
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Admin: remove a user account. Admins can't delete themselves or
// other admins through this endpoint, to avoid accidental lockouts.
exports.deleteUser = async (req, res) => {

    try {

        if (req.params.id === req.user.id) {
            return res.status(400).json({
                success: false,
                message: "You can't delete your own account here"
            });
        }

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (user.role === "admin") {
            return res.status(403).json({
                success: false,
                message: "Admin accounts can't be deleted from this panel"
            });
        }

        await user.deleteOne();

        res.json({
            success: true,
            message: "User Deleted"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Admin: list every job with the recruiter who posted it
exports.getAllJobs = async (req, res) => {

    try {

        const jobs = await Job.find()
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });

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