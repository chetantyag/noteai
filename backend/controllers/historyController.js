const { notesStore } = require("./notesController");

// GET /api/history
const getHistory = (req, res) => {
  const limit = Math.min(parseInt(req.query.limit) || 10, 50);
  const history = notesStore.slice(0, limit).map(({ id, topic, format, depth, wordCount, createdAt }) => ({
    id,
    topic,
    format,
    depth,
    wordCount,
    createdAt,
  }));
  res.json({ success: true, history, total: notesStore.length });
};

// DELETE /api/history
const clearHistory = (req, res) => {
  notesStore.length = 0;
  res.json({ success: true, message: "History cleared." });
};

module.exports = { getHistory, clearHistory };
