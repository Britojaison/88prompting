"use client";

import { useState } from "react";
import MediaDropdown from "../components/prompt/MediaDropdown";
import OptionsDropdown from "../components/prompt/OptionsDropdown";
import PromptInput from "../components/prompt/PromptInput";
import PromptOutput from "../components/prompt/PromptOutput";
import Header from "../components/layout/Header";

export default function HomePage() {
  const [mediaType, setMediaType] = useState("text");
  const [options, setOptions] = useState("default");
  const [basePrompt, setBasePrompt] = useState("");
  const [extraNotes, setExtraNotes] = useState("");
  const [enhancedPrompt, setEnhancedPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEnhance = async () => {
    if (!basePrompt.trim()) return;

    setLoading(true);
    setEnhancedPrompt("");

    try {
      const res = await fetch("/api/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mediaType,
          options,
          basePrompt,
          extraNotes,
        }),
      });

      const data = await res.json();
      setEnhancedPrompt(data.enhancedPrompt || "");
    } catch {
      setEnhancedPrompt("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="glass-card fade-in">
      <Header />

      <h1 className="page-title">Prompt Enhancer</h1>
      <p className="page-subtitle">
        Transform simple ideas into powerful, optimized AI prompts
      </p>

      <div className="section">
        <MediaDropdown value={mediaType} onChange={setMediaType} />
      </div>

      <div className="section">
        <OptionsDropdown value={options} onChange={setOptions} />
      </div>

      <div className="section">
        <PromptInput
          basePrompt={basePrompt}
          extraNotes={extraNotes}
          onBasePromptChange={setBasePrompt}
          onExtraNotesChange={setExtraNotes}
        />
      </div>

      <div className="section">
        <button
          className="button"
          onClick={handleEnhance}
          disabled={loading}
          style={{ opacity: loading ? 0.7 : 1 }}
        >
          {loading ? "Enhancing..." : "Enhance Prompt"}
        </button>
      </div>

      <div className="divider" />

      <PromptOutput value={enhancedPrompt} />
    </main>
  );
}
