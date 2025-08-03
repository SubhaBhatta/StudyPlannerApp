import React, { useState, useEffect } from "react";
import StudyForm from "../components/StudyForm";
import SessionList from "../components/SessionList";

const LOCAL_KEY = "study_sessions_localhost";

const Home = () => {
  const [sessions, setSessions] = useState(() => {
    const stored = localStorage.getItem(LOCAL_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(sessions));
  }, [sessions]);

  const addSession = (session) => {
    setSessions([session, ...sessions]);
  };

  const deleteSession = (id) => {
    setSessions(sessions.filter((s) => s.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <h1 className="text-center text-3xl font-bold text-blue-800 mb-4">
        📖 Study Planner App
      </h1>
      <StudyForm addSession={addSession} />
      <SessionList sessions={sessions} deleteSession={deleteSession} />
    </div>
  );
};

export default Home;
