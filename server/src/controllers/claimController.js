const Claim = require("../models/Claim");
const Deal = require("../models/Deal");
const User = require("../models/User");

const claimDeal = async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.dealId);

    if (!deal) {
      return res.status(404).json({ message: "Deal not found" });
    }

    const user = await User.findById(req.user.id);

    if (deal.isLocked && !user.isVerified) {
      return res.status(403).json({
        message: "This deal requires verification"
      });
    }

    const existingClaim = await Claim.findOne({
      user: user._id,
      deal: deal._id
    });

    if (existingClaim) {
      return res.status(400).json({
        message: "Deal already claimed"
      });
    }

    const claim = await Claim.create({
      user: user._id,
      deal: deal._id
    });

    res.status(201).json(claim);
  } catch (error) {
        console.error("CLAIM ERROR:", error);
        res.status(500).json({ 
           message: "Failed to claim deal",
           error: error.message 
     });
    }
};

const getUserClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ user: req.user.id })
      .populate("deal");

    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch claims" });
  }
};

const updateClaimStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const claim = await Claim.findById(req.params.claimId);

    if (!claim) {
      return res.status(404).json({ message: "Claim not found" });
    }

    claim.status = status;
    await claim.save();

    res.json({ message: "Claim updated", claim });
  } catch (error) {
    res.status(500).json({ message: "Failed to update claim" });
  }
};

module.exports = { claimDeal, getUserClaims, updateClaimStatus };
