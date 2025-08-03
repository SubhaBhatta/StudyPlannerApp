import React, { useState } from "react";

const StudyForm = ({ addSession }) => {
  const [subject, setSubject] = useState("");
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");
  const [tags, setTags] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    if (!subject.trim()) {
      setError("Subject is required.");
      return;
    }
    if (!duration || isNaN(duration) || Number(duration) <= 0) {
      setError("Duration must be a positive number.");
      return;
    }

    const newSession = {
      id: Date.now(),
      subject,
      duration: Number(duration),
      notes: notes.trim(),
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      time: new Date().toISOString(),
    };

    addSession(newSession);
    setSubject("");
    setDuration("");
    setNotes("");
    setTags("");
    setSuccess(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md p-6 rounded-xl w-full max-w-md mx-auto mt-6"
    >
      <h2 className="text-xl font-bold mb-4 text-gray-700">
        📚 Add Study Session
      </h2>
      {error && <div className="mb-2 text-red-600">{error}</div>}
      {success && <div className="mb-2 text-green-600">Session added!</div>}
      <input
        type="text"
        placeholder="Subject or Topic"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="w-full p-2 mb-3 border rounded"
      />
      <input
        type="number"
        placeholder="Duration (minutes)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
        className="w-full p-2 mb-3 border rounded"
      />
      <input
        type="text"
        placeholder="Tags (comma separated, optional)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="w-full p-2 mb-3 border rounded"
      />
      <textarea
        placeholder="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full p-2 mb-3 border rounded"
      />
      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
      >
        ➕ Add Session
      </button>
    </form>
  );
};

export default StudyForm;
