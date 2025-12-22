"use client";

type OptionsDropdownProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function OptionsDropdown({
  value,
  onChange,
}: OptionsDropdownProps) {
  return (
    <div className="section">
      <label className="label">Enhancement Style</label>
      <select
        className="select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="default">Balanced / General Purpose</option>
        <option value="creative">Highly Creative</option>
        <option value="professional">Professional & Formal</option>
        <option value="concise">Concise & Direct</option>
        <option value="detailed">Very Detailed</option>
        <option value="step_by_step">Step-by-Step Instructional</option>
        <option value="marketing">Marketing / Persuasive</option>
        <option value="technical">Technical / Precise</option>
      </select>
    </div>
  );
}
