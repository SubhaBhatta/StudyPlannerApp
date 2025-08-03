import React, { useState, useEffect, useRef } from "react";

const TOTAL_SECONDS = (m, s) => m * 60 + s;

const Timer = () => {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [status, setStatus] = useState("Ready");
  const [inputMinutes, setInputMinutes] = useState(25);
  const [inputSeconds, setInputSeconds] = useState(0);

  const audioRef = useRef(null);

  // Calculate progress
  const totalInitial = TOTAL_SECONDS(inputMinutes, inputSeconds);
  const totalCurrent = TOTAL_SECONDS(minutes, seconds);
  const progress =
    totalInitial > 0 ? ((totalInitial - totalCurrent) / totalInitial) * 100 : 0;

  useEffect(() => {
    let timer;
    if (isRunning && totalCurrent > 0) {
      setStatus("Running");
      timer = setInterval(() => {
        setSeconds((prev) => {
          if (prev === 0) {
            if (minutes === 0) {
              clearInterval(timer);
              setIsRunning(false);
              setStatus("Completed");
              if (audioRef.current) audioRef.current.play();
              return 0;
            } else {
              setMinutes((m) => m - 1);
              return 59;
            }
          } else {
            return prev - 1;
          }
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning, minutes, seconds, totalCurrent]);

  const reset = () => {
    setIsRunning(false);
    setMinutes(inputMinutes);
    setSeconds(inputSeconds);
    setStatus("Ready");
  };

  const handleSetTime = () => {
    if (
      inputMinutes >= 0 &&
      inputMinutes <= 60 &&
      inputSeconds >= 0 &&
      inputSeconds < 60 &&
      (inputMinutes > 0 || inputSeconds > 0)
    ) {
      setMinutes(inputMinutes);
      setSeconds(inputSeconds);
      setIsRunning(false);
      setStatus("Ready");
    }
  };

  // Prevent starting if timer is at 0
  const canStart = !isRunning && totalCurrent > 0;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-orange-100 to-pink-200 text-gray-800 px-4">
      <div className="bg-white/80 shadow-xl rounded-2xl p-8 w-full max-w-md flex flex-col items-center">
        <h1 className="text-3xl font-extrabold mb-2 tracking-tight text-indigo-600 flex items-center gap-2">
          <span role="img" aria-label="tomato">
            🍅
          </span>{" "}
          Pomodoro Timer
        </h1>
        <p
          className={`text-sm mb-4 font-medium ${
            status === "Completed" ? "text-green-600" : "text-gray-500"
          }`}
        >
          Status: <span className="font-semibold">{status}</span>
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
          <div
            className="bg-indigo-400 h-3 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="text-6xl font-mono mb-6 select-none">
          {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </div>

        <div className="flex gap-3 mb-6 w-full justify-center">
          <button
            onClick={() => setIsRunning(true)}
            disabled={!canStart}
            className={`px-5 py-2 rounded-full font-semibold shadow transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
              canStart
                ? "bg-indigo-500 text-white hover:bg-indigo-600"
                : "bg-indigo-200 text-white cursor-not-allowed"
            }`}
          >
            Start
          </button>
          <button
            onClick={() => setIsRunning(false)}
            disabled={!isRunning}
            className={`px-5 py-2 rounded-full font-semibold shadow transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-300 ${
              isRunning
                ? "bg-yellow-400 text-white hover:bg-yellow-500"
                : "bg-yellow-200 text-white cursor-not-allowed"
            }`}
          >
            Pause
          </button>
          <button
            onClick={reset}
            className="bg-red-500 text-white px-5 py-2 rounded-full font-semibold shadow hover:bg-red-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-300"
          >
            Reset
          </button>
        </div>

        <div className="mb-4 w-full flex flex-col items-center">
          <label className="text-xs font-medium text-gray-700 mb-1">
            Set Timer
          </label>
          <div className="flex gap-2 w-full justify-center">
            <input
              type="number"
              min="0"
              max="60"
              value={inputMinutes}
              onChange={(e) =>
                setInputMinutes(
                  Math.max(0, Math.min(60, Number(e.target.value)))
                )
              }
              className="border rounded px-2 py-1 w-16 text-center focus:ring-2 focus:ring-indigo-200"
              placeholder="Min"
            />
            <span className="text-lg font-bold">:</span>
            <input
              type="number"
              min="0"
              max="59"
              value={inputSeconds}
              onChange={(e) =>
                setInputSeconds(
                  Math.max(0, Math.min(59, Number(e.target.value)))
                )
              }
              className="border rounded px-2 py-1 w-16 text-center focus:ring-2 focus:ring-indigo-200"
              placeholder="Sec"
            />
            <button
              onClick={handleSetTime}
              className="ml-2 bg-indigo-500 text-white px-3 py-1 rounded-full font-semibold shadow hover:bg-indigo-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              Set
            </button>
          </div>
        </div>

        <audio
          ref={audioRef}
          src="https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3"
          preload="auto"
        />
      </div>
    </div>
  );
};

export default Timer;
