import React, { useState } from "react";
import { sections } from "../data/profile";
export default function Palette({ open, go, theme }) {
  const [query, set] = useState("");
  const choices = {
    ...sections,
    lab: "API playground",
    resume: "Résumé preview",
    terminal: "Terminal",
    theme: "Switch theme",
  };
  const list = Object.entries(choices).filter(([, label]) =>
    label.toLowerCase().includes(query.toLowerCase()),
  );
  function choose(id) {
    if (id === "terminal" || id === "resume") open(id);
    else if (id === "theme") {
      open(null);
      theme((old) => !old);
    } else go(id);
  }
  return (
    <>
      <input
        type="search"
        aria-label="Find a section"
        placeholder="Search sections and actions"
        value={query}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && list.length) { e.preventDefault(); choose(list[0][0]); }
        }}
      />
      <div id="commands">
        {list.length
          ? list.map(([key, label]) => (
              <button key={key} onClick={() => choose(key)}>
                {label} ↗
              </button>
            ))
          : "No match. Try skills or projects."}
      </div>
    </>
  );
}
