const express = require("express");
const { postAReview, getUsersReview, getTotalReviewsCount } = require("./review.controller");
const verifyToken = require("../middleware/verifyToken");
const router = express.Router();

router.post("/post-review", verifyToken, postAReview);
router.get("/total-reviews", getTotalReviewsCount);
router.get("/:userId", getUsersReview);

module.exports = router;
