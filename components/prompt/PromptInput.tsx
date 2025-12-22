"use client";

type PromptInputProps = {
  basePrompt: string;
  extraNotes: string;
  onBasePromptChange: (value: string) => void;
  onExtraNotesChange: (value: string) => void;
};

export default function PromptInput({
  basePrompt,
  extraNotes,
  onBasePromptChange,
  onExtraNotesChange,
}: PromptInputProps) {
  return (
    <div className="section">
      <div className="section">
        <label className="label">Original Prompt</label>
        <textarea
          className="textarea"
          placeholder="Enter your original prompt here..."
          value={basePrompt}
          onChange={(e) => onBasePromptChange(e.target.value)}
        />
      </div>

      <div className="section">
        <label className="label">Additional Instructions</label>
        <textarea
          className="textarea"
          placeholder="Add tone, style, constraints, audience, or any extra guidance..."
          value={extraNotes}
          onChange={(e) => onExtraNotesChange(e.target.value)}
        />
      </div>
    </div>
  );
}
