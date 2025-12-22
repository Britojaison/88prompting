"use client";

type PromptOutputProps = {
  value: string;
};

export default function PromptOutput({ value }: PromptOutputProps) {
  if (!value) {
    return (
      <div className="section">
        <div className="output-box" style={{ opacity: 0.6 }}>
          Your enhanced prompt will appear here once you click “Enhance
          Prompt”. The result will be optimized based on your selected medium,
          style, and instructions.
        </div>
      </div>
    );
  }

  return (
    <div className="section fade-in">
      <label className="label">Enhanced Prompt</label>
      <div className="output-box">{value}</div>
    </div>
  );
}
