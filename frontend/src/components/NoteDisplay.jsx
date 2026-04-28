import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Copy, RefreshCw, Trash2, FileText, Hash, AlignLeft } from "lucide-react";
import toast from "react-hot-toast";

const NoteDisplay = ({ note, onDelete, onRegenerate }) => {
  if (!note) return null;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(note.content);
    toast.success("Copied to clipboard!");
  };

  const formatLabel = {
    structured: "Structured",
    summary:    "Summary",
    bullets:    "Bullets",
    cornell:    "Cornell",
    mindmap:    "Mind Map",
  };

  return (
    <div className="note-display">
      <div className="note-display-header">
        <div className="note-display-title">
          <FileText size={15} />
          <span>{note.topic.length > 50 ? note.topic.slice(0, 50) + "…" : note.topic}</span>
        </div>
        <div className="note-actions">
          <button className="icon-btn" title="Copy" onClick={copyToClipboard}>
            <Copy size={14} />
          </button>
          <button className="icon-btn" title="Regenerate" onClick={onRegenerate}>
            <RefreshCw size={14} />
          </button>
          <button className="icon-btn danger" title="Delete" onClick={() => onDelete(note.id)}>
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="note-meta">
        <span className="meta-pill">
          <Hash size={10} /> {formatLabel[note.format] || note.format}
        </span>
        <span className="meta-pill">
          <AlignLeft size={10} /> {note.depth}
        </span>
        <span className="meta-pill">
          {note.wordCount} words
        </span>
        <span className="meta-pill muted">
          {new Date(note.createdAt).toLocaleTimeString()}
        </span>
      </div>

      <div className="note-content">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {note.content}
        </ReactMarkdown>
      </div>
    </div>
  );
};

export default NoteDisplay;
