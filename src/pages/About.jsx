import React from "react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-pink-100 px-4 py-12">
      <div className="bg-white/90 shadow-2xl rounded-3xl p-12 max-w-2xl w-full flex flex-col items-center space-y-8">
        <h2 className="text-4xl font-extrabold text-indigo-600 flex items-center gap-3">
          <span role="img" aria-label="info">
            ℹ️
          </span>
          About This App
        </h2>
        <p className="text-xl text-gray-700 text-center max-w-xl">
          Welcome to{" "}
          <span className="font-bold text-indigo-500">Study Planner</span>! This
          playful, minimal, and modern app helps you organize your study
          sessions and stay productive.
        </p>
        <div className="w-full flex flex-col items-center">
          <div className="flex flex-wrap gap-4 mb-6 justify-center">
            <span className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold shadow-sm">
              React
            </span>
            <span className="bg-pink-50 text-pink-700 px-4 py-2 rounded-full text-sm font-semibold shadow-sm">
              Tailwind CSS
            </span>
            <span className="bg-yellow-50 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold shadow-sm">
              Vite
            </span>
          </div>
          <div className="w-2/3 border-t border-gray-200 mb-6"></div>
        </div>
        <p className="text-lg text-gray-600 text-center">
          Built with <span className="text-red-400">❤️</span> by{" "}
          <span className="font-semibold text-gray-800">Subhadaya Bhatta</span>{" "}
          &copy; 2025
        </p>
        <p className="text-base text-gray-400 text-center">
          Keep learning, keep growing! 🚀
        </p>
      </div>
    </div>
  );
};

export default About;
