"use client";
import { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (mode: "summarize" | "expand") => {
    if (!text.trim()) return;

    setLoading(true);
    setOutput("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, mode }),
      });

      if (!res.ok) {
        // try to get any error text to show the user
        const errText = await res.text();
        setOutput(`Error: ${res.status} ${errText}`);
        return;
      }

      const data = await res.json();
      setOutput(data.result || data.error || "No response content.");
    } catch (err) {
      console.error("Request failed:", err);
      setOutput("Network error or unexpected response. Check the server logs.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <div className="w-full max-w-2xl bg-white shadow-2xl rounded-3xl p-8 border border-gray-200">
        <h1 className="text-4xl font-extrabold mb-6 text-center text-purple-700 drop-shadow-lg tracking-tight">
          AI Content Helper
        </h1>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your text or idea..."
          className="w-full h-40 border-2 border-purple-300 focus:border-purple-500 rounded-xl p-4 mb-6 text-gray-900 placeholder-gray-500 bg-purple-50 text-lg shadow-sm transition-all duration-200"
        />

        <div className="flex gap-6 justify-center mb-6">
          <button
            onClick={() => handleGenerate("summarize")}
            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            Summarize
          </button>
          <button
            onClick={() => handleGenerate("expand")}
            className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            Generate Paragraph
          </button>
        </div>

        <div className="border-t-2 border-purple-200 pt-6 mt-4">
          <h2 className="font-bold text-lg mb-3 text-blue-700 tracking-wide">Output:</h2>
          <div className="min-h-[120px] whitespace-pre-wrap bg-gradient-to-br from-gray-100 via-purple-50 to-blue-50 rounded-xl p-5 text-gray-900 text-base font-medium shadow-inner border border-purple-100">
            {loading ? <span className="text-purple-600 font-semibold">⏳ Generating...</span> : output ? <span className="text-gray-800">{output}</span> : <span className="text-gray-400">No output yet.</span>}
          </div>
        </div>
      </div>
    </main>
  );
}
