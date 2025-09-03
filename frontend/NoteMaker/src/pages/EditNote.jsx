import React, { useState, useEffect } from "react";
import api from "../lib/axios";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function EditNote() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchNote() {
      try {
        const res = await api.get(`/notes/${id}`);
        setTitle(res.data.title);
        setContent(res.data.content);
      } catch {
        toast.error("Failed to load note");
      }
    }
    fetchNote();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/notes/${id}`, { title, content });
      toast.success("Note updated successfully");
      navigate("/");
    } catch {
      toast.error("Failed to update note");
    }
  };

  return (
    <div className="container">
      <h1>Edit Note</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows="8"
        />
        <button type="submit">Update Note</button>
      </form>
    </div>
  );
}
