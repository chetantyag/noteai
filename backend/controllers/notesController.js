const { GoogleGenerativeAI } = require("@google/generative-ai");
const { v4: uuidv4 } = require("uuid");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// In-memory store (replace with DB in production)
const notesStore = [];

const FORMAT_PROMPTS = {
  structured: "structured notes with a main title (#), clear section headings (##), and subsections (###). Include key concepts, definitions, and explanations organized logically.",
  summary:    "a concise executive summary. Start with a one-paragraph overview, then list the 5 most important takeaways as bullet points.",
  bullets:    "clean hierarchical bullet-point notes. Use main bullets for major topics and indented sub-bullets for details.",
  cornell:    "Cornell-style notes with three sections: 'Cues / Key Questions' (left column as a list of questions), 'Notes' (detailed notes), and 'Summary' (2-3 sentence recap at the bottom).",
  mindmap:    "a hierarchical mind map in text format. Use indentation to show relationships. Central topic at top, main branches below, sub-branches further indented.",
};

const DEPTH_INSTRUCTIONS = {
  basic:        "Keep explanations simple, beginner-friendly, and concise. Avoid jargon.",
  intermediate: "Include moderate detail, real-world examples, and key terminology with brief definitions.",
  advanced:     "Be comprehensive and in-depth. Include technical nuance, edge cases, comparisons, and expert-level insight.",
};

const buildPrompt = (topic, format, depth) => `
You are an expert educator and note-taker. Generate ${FORMAT_PROMPTS[format]}

Topic: "${topic}"

Depth level: ${DEPTH_INSTRUCTIONS[depth]}

Formatting rules:
- Use markdown: # for title, ## for sections, ### for subsections
- Bold (**text**) for key terms
- Use bullet lists (-) or numbered lists (1.) where appropriate
- Keep the output clean, organized, and easy to read
- Do not include any preamble like "Here are your notes:" — start directly with the content

Generate the notes now:
`.trim();

// POST /api/notes/generate
const generateNotes = async (req, res, next) => {
  try {
    const { topic, format = "structured", depth = "intermediate" } = req.body;

    if (!topic || typeof topic !== "string" || topic.trim().length < 2) {
      return res.status(400).json({ error: "Topic must be at least 2 characters." });
    }
    if (!FORMAT_PROMPTS[format]) {
      return res.status(400).json({ error: "Invalid format. Choose: structured, summary, bullets, cornell, mindmap." });
    }
    if (!DEPTH_INSTRUCTIONS[depth]) {
      return res.status(400).json({ error: "Invalid depth. Choose: basic, intermediate, advanced." });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const result = await model.generateContent(buildPrompt(topic.trim(), format, depth));
    const response = await result.response;
    const content = response.text().trim();

    const wordCount = content.split(/\s+/).length;

    const note = {
      id: uuidv4(),
      topic: topic.trim(),
      format,
      depth,
      content,
      wordCount,
      createdAt: new Date().toISOString(),
    };

    // Keep last 50 notes in memory
    notesStore.unshift(note);
    if (notesStore.length > 50) notesStore.pop();

    res.status(201).json({
      success: true,
      note,
    });
  } catch (err) {
    if (err?.status === 401 || err?.message?.includes('API_KEY')) {
      return res.status(401).json({ error: "Invalid Gemini API key. Check your .env file." });
    }
    next(err);
  }
};

// GET /api/notes/:id
const getNoteById = (req, res) => {
  const note = notesStore.find((n) => n.id === req.params.id);
  if (!note) return res.status(404).json({ error: "Note not found." });
  res.json({ success: true, note });
};

// DELETE /api/notes/:id
const deleteNote = (req, res) => {
  const index = notesStore.findIndex((n) => n.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Note not found." });
  notesStore.splice(index, 1);
  res.json({ success: true, message: "Note deleted." });
};

// GET /api/notes (all)
const getAllNotes = (req, res) => {
  res.json({ success: true, notes: notesStore, total: notesStore.length });
};

module.exports = { generateNotes, getNoteById, deleteNote, getAllNotes, notesStore };
