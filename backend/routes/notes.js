const express = require("express");
const router = express.Router();
const { generateNotes, getNoteById, deleteNote, getAllNotes } = require("../controllers/notesController");

router.get("/", getAllNotes);
router.post("/generate", generateNotes);
router.get("/:id", getNoteById);
router.delete("/:id", deleteNote);

module.exports = router;
