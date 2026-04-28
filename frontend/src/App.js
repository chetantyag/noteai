import React, { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import NoteForm from "./components/NoteForm";
import NoteDisplay from "./components/NoteDisplay";
import HistorySidebar from "./components/HistorySidebar";
import { useNotes } from "./hooks/useNotes";
import "./App.css";

function App() {
  const { note, history, loading, generate, fetchHistory, loadNote, deleteNote, clearHistory } = useNotes();
  const [lastArgs, setLastArgs] = useState(null);

  useEffect(() => { fetchHistory(); }, []);

  const handleGenerate = (topic, format, depth) => {
    setLastArgs({ topic, format, depth });
    generate(topic, format, depth);
  };

  const handleRegenerate = () => {
    if (lastArgs) generate(lastArgs.topic, lastArgs.format, lastArgs.depth);
  };

  return (
    <div className="app-shell">
      <Toaster position="top-right" toastOptions={{ duration: 2500 }} />

      <header className="app-header">
        <div className="logo">
          Note<span className="logo-accent">AI</span>
        </div>
      </header>

      <div className="app-body">
        <aside className="app-sidebar">
          <HistorySidebar
            history={history}
            onLoad={loadNote}
            onDelete={deleteNote}
            onClear={clearHistory}
          />
        </aside>

        <main className="app-main">
          <div className="main-card">
            <div className="main-card-header">
              <h1 className="main-title">AI Notes Generator</h1>
              <p className="main-subtitle">
                Turn any topic into beautifully structured notes — instantly.
              </p>
            </div>
            <NoteForm onGenerate={handleGenerate} loading={loading} />
          </div>

          {!note && !loading && (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <div className="empty-text">Your generated notes will appear here</div>
            </div>
          )}

          {loading && (
            <div className="loading-state">
              <div className="loading-dots">
                <span /><span /><span />
              </div>
              <div className="loading-text">Generating your notes...</div>
            </div>
          )}

          {note && !loading && (
            <NoteDisplay
              note={note}
              onDelete={deleteNote}
              onRegenerate={handleRegenerate}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
