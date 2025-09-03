import React, { useState, useEffect, useContext } from "react";
import api from "../lib/axios";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { AuthContext } from "../context/AuthContext";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const { logout } = useContext(AuthContext);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await api.get("/notes");
      setNotes(res.data);
    } catch (error) {
      if (error.response && error.response.status === 401) {
        toast.error("Session expired, please log in again.");
        logout();
      } else {
        toast.error("Failed to fetch notes");
      }
    }
  };

  const deleteNote = async (id) => {
    if (!window.confirm("Are you sure to delete this note?")) return;
    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((note) => note._id !== id));
      toast.success("Note deleted successfully");
    } catch {
      toast.error("Failed to delete note");
    }
  };

  return (
    <div className="container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Your Notes</h1>
        <Link to="/create">
          <button>Create New Note</button>
        </Link>
      </div>
      {notes.length === 0 ? (
        <p>No notes found. Create one!</p>
      ) : (
        notes.map((note) => (
          <div key={note._id} className="note-card">
            <Link to={`/edit/${note._id}`}>
              <h3>{note.title}</h3>
              <p>{note.content.substring(0, 100)}...</p>
            </Link>
            <button onClick={() => deleteNote(note._id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}
