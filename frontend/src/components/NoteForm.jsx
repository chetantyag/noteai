import React, { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";

const FORMATS = [
  { value: "structured", label: "Structured Notes" },
  { value: "summary",    label: "Quick Summary"    },
  { value: "bullets",    label: "Bullet Points"    },
  { value: "cornell",    label: "Cornell Style"    },
  { value: "mindmap",    label: "Mind Map"         },
];

const DEPTHS = [
  { value: "basic",        label: "Basic"        },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced",     label: "Advanced"     },
];

const NoteForm = ({ onGenerate, loading }) => {
  const [topic,  setTopic]  = useState("");
  const [format, setFormat] = useState("structured");
  const [depth,  setDepth]  = useState("intermediate");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    onGenerate(topic, format, depth);
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Format</label>
          <select
            className="form-select"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
          >
            {FORMATS.map((f) => (
              <option key={f.value} value={f.value}>{f.label}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Depth</label>
          <select
            className="form-select"
            value={depth}
            onChange={(e) => setDepth(e.target.value)}
          >
            {DEPTHS.map((d) => (
              <option key={d.value} value={d.value}>{d.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Topic or Text</label>
        <textarea
          className="form-textarea"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter any topic (e.g. 'Photosynthesis', 'React Hooks', 'World War II') or paste raw text to convert into notes..."
          rows={4}
        />
      </div>

      <button
        type="submit"
        className="generate-btn"
        disabled={loading || !topic.trim()}
      >
        {loading ? (
          <>
            <Loader2 size={16} className="spin" />
            Generating Notes...
          </>
        ) : (
          <>
            <Sparkles size={16} />
            Generate Notes
          </>
        )}
      </button>
    </form>
  );
};

export default NoteForm;
