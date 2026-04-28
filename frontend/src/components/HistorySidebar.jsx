import React from "react";
import { Clock, Trash2, X } from "lucide-react";

const HistorySidebar = ({ history, onLoad, onDelete, onClear }) => {
  const formatLabel = {
    structured: "Struct",
    summary:    "Sum",
    bullets:    "Bullets",
    cornell:    "Cornell",
    mindmap:    "Map",
  };

  if (history.length === 0) {
    return (
      <div className="sidebar">
        <div className="sidebar-header">
          <span className="sidebar-title"><Clock size={14} /> History</span>
        </div>
        <div className="sidebar-empty">No notes yet. Generate one to get started!</div>
      </div>
    );
  }

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-title"><Clock size={14} /> History</span>
        <button className="clear-btn" onClick={onClear} title="Clear all">
          <Trash2 size={12} /> Clear
        </button>
      </div>
      <div className="history-list">
        {history.map((item) => (
          <div
            key={item.id}
            className="history-item"
            onClick={() => onLoad(item.id)}
          >
            <div className="history-item-body">
              <div className="history-topic">
                {item.topic.length > 36 ? item.topic.slice(0, 36) + "…" : item.topic}
              </div>
              <div className="history-meta">
                <span className="tiny-badge">{formatLabel[item.format]}</span>
                <span className="tiny-badge">{item.depth}</span>
                <span className="tiny-muted">{item.wordCount}w</span>
              </div>
            </div>
            <button
              className="icon-btn-sm"
              onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}
              title="Delete"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistorySidebar;
