const express = require("express");
const router = express.Router();

const { getDeals, getDealById } = require("../controllers/dealController");
const Deal = require("../models/Deal");

// TEMPORARY SEED ROUTE
router.post("/seed", async (req, res) => {
  try {
    const deal = await Deal.create(req.body);
    res.status(201).json(deal);
  } catch (error) {
    console.error("DEAL ERROR:", error);   // 👈 add this
    res.status(500).json({
      message: "Failed to create deal",
      error: error.message
    });
  }
});


router.get("/", getDeals);
router.get("/:id", getDealById);

module.exports = router;
