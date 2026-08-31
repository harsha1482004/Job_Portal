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

const recruiterOnly =
require(
"../middleware/recuiterMiddleware"
);

router.post(
    "/schedule",
    protect,
    recruiterOnly,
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