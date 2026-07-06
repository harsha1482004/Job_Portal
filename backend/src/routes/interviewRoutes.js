const express =
require("express");

const router =
express.Router();

const {

    scheduleInterview,

    getMyInterviews,

    getRecruiterInterviews

} =
require(
"../controllers/interviewController"
);

const protect =
require(
"../middleware/authMiddleware"
);

router.post(
    "/schedule",
    protect,
    scheduleInterview
);

router.get(
    "/my",
    protect,
    getMyInterviews
);

router.get(
    "/recruiter",
    protect,
    getRecruiterInterviews
);

module.exports = router;