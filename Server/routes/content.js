const express = require("express");
const {
  createContent,
  listContent,
  deleteContent,
} = require("../controllers/content");
const { authCheck, adminCheck } = require("../middlewares/authCheck");

const router = express.Router();

// Get all content
router.get("/contents", listContent);

// Create content (admin only)
router.post("/contents", authCheck, adminCheck, createContent);

// Delete content (admin only)
router.delete("/contents/:id", authCheck, adminCheck, deleteContent);

module.exports = router;
