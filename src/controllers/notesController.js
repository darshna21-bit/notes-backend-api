const { cleanString, isEmptyString } = require("../utils/helpers");

let notes = [];
let idCounter = 1;

// CREATE NOTE
function createNote(req, res) {
  let { title, content } = req.body;

  title = cleanString(title);
  content = cleanString(content);

  if (isEmptyString(title) || isEmptyString(content)) {
    return res.status(400).json({
      message: "Title and content are required"
    });
  }

  const now = new Date();

  const note = {
    id: idCounter++,
    title,
    content,
    created_at: now,
    updated_at: now
  };

  notes.push(note);
  res.status(201).json(note);
}

// GET ALL NOTES
function getAllNotes(req, res) {
  const sortedNotes = [...notes].sort(
    (a, b) => b.updated_at - a.updated_at
  );
  res.json(sortedNotes);
}

// UPDATE NOTE
function updateNote(req, res) {
  const id = parseInt(req.params.id);
  const note = notes.find(n => n.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  let { title, content } = req.body;
  let updated = false;

  if (title !== undefined) {
    title = cleanString(title);
    if (!isEmptyString(title) && title !== note.title) {
      note.title = title;
      updated = true;
    }
  }

  if (content !== undefined) {
    content = cleanString(content);
    if (!isEmptyString(content) && content !== note.content) {
      note.content = content;
      updated = true;
    }
  }

  if (!updated) {
    return res.json({
      message: "No changes detected in the note"
    });
  }

  note.updated_at = new Date();
  res.json(note);
}

// SEARCH NOTES
function searchNotes(req, res) {
  let query = cleanString(req.query.q || "");

  if (isEmptyString(query)) {
    return res.status(400).json({
      message: "Search query cannot be empty"
    });
  }

  query = query.toLowerCase();

  const result = notes.filter(note =>
    note.title.toLowerCase().includes(query) ||
    note.content.toLowerCase().includes(query)
  );

  res.json(result);
}

module.exports = {
  createNote,
  getAllNotes,
  updateNote,
  searchNotes
};
