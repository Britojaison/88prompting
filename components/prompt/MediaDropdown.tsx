"use client";

type MediaDropdownProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function MediaDropdown({
  value,
  onChange,
}: MediaDropdownProps) {
  return (
    <div className="section">
      <label className="label">Target Medium</label>
      <select
        className="select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="text">Text (Chat / Writing)</option>
        <option value="image">Image (AI Art / Photos)</option>
        <option value="video">Video (AI Video / Ads)</option>
        <option value="audio">Audio (Voice / Music)</option>
        <option value="code">Code (Programming)</option>
      </select>
    </div>
  );
}
