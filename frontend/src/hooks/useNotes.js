import { useState, useCallback } from "react";
import { notesApi, historyApi } from "../utils/api";
import toast from "react-hot-toast";

export const useNotes = () => {
  const [note, setNote] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generate = useCallback(async (topic, format, depth) => {
    setLoading(true);
    setError(null);
    try {
      const res = await notesApi.generate(topic, format, depth);
      setNote(res.data.note);
      fetchHistory();
      toast.success("Notes generated!");
      return res.data.note;
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchHistory = useCallback(async () => {
    try {
      const res = await historyApi.get(8);
      setHistory(res.data.history);
    } catch (_) {}
  }, []);

  const loadNote = useCallback(async (id) => {
    try {
      const res = await notesApi.getById(id);
      setNote(res.data.note);
    } catch (err) {
      toast.error("Could not load note.");
    }
  }, []);

  const deleteNote = useCallback(async (id) => {
    try {
      await notesApi.delete(id);
      setHistory((prev) => prev.filter((n) => n.id !== id));
      if (note?.id === id) setNote(null);
      toast.success("Note deleted.");
    } catch (err) {
      toast.error("Could not delete note.");
    }
  }, [note]);

  const clearHistory = useCallback(async () => {
    try {
      await historyApi.clear();
      setHistory([]);
      setNote(null);
      toast.success("History cleared.");
    } catch (_) {}
  }, []);

  return {
    note, history, loading, error,
    generate, fetchHistory, loadNote, deleteNote, clearHistory,
  };
};
