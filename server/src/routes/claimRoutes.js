const express = require("express");
const router = express.Router();
const adminOnly = require("../middleware/adminMiddleware");
const { updateClaimStatus } = require("../controllers/claimController");


const { protect, authorizeAdmin } = require("../middleware/authMiddleware");

const { claimDeal, getUserClaims } = require("../controllers/claimController");

router.post("/:dealId", protect, claimDeal);
router.get("/my", protect, getUserClaims);
router.put("/:claimId/status", protect, adminOnly, updateClaimStatus);


module.exports = router;
