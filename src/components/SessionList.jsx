import React from "react";

const formatTime = (iso) => {
  const d = new Date(iso);
  return d.toLocaleString();
};

const SessionList = ({ sessions, deleteSession }) => {
  if (sessions.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-4">No sessions added yet!</p>
    );
  }

  return (
    <div className="mt-6 max-w-md mx-auto">
      <h2 className="text-lg font-bold mb-2 text-gray-700">
        📅 Today's Sessions
      </h2>
      <ul className="space-y-2">
        {sessions.map((session) => (
          <li
            key={session.id}
            className="bg-gray-100 p-3 rounded-lg shadow-sm flex flex-col gap-1 relative"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium text-blue-600">
                {session.subject}
              </span>
              <button
                onClick={() => deleteSession(session.id)}
                className="ml-2 text-red-500 hover:text-red-700 text-sm px-2 py-1 rounded"
                title="Delete session"
              >
                🗑️
              </button>
            </div>
            <span className="text-sm text-gray-600">
              {session.duration} minutes
            </span>
            {session.notes && (
              <div className="text-xs text-gray-700 bg-blue-50 rounded p-1 mt-1">
                <span className="font-semibold">Notes:</span> {session.notes}
              </div>
            )}
            {session.tags && session.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-1">
                {session.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-blue-200 text-blue-800 text-xs px-2 py-0.5 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
            {session.time && (
              <div className="text-xs text-gray-400 mt-1">
                Added: {formatTime(session.time)}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SessionList;
