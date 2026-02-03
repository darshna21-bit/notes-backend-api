const express = require("express");
const router = express.Router();

const {
  createNote,
  getAllNotes,
  updateNote,
  searchNotes
} = require("../controllers/notesController");

const rateLimiter = require("../middlewares/rateLimiter");

router.post("/notes", rateLimiter, createNote);
router.get("/notes", getAllNotes);
router.put("/notes/:id", updateNote);
router.get("/notes/search", searchNotes);

module.exports = router;
