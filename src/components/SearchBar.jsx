import React from "react";

export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="search"
      placeholder="Search date / description / temp..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search forecast"
    />
  );
}
