import React from "react";
import { toolsUsed } from "../data/toolsUsed";
export default function Expertise({ skill, select }) {
  return (
    <section id="expertise" className="wrap band">
      <small>02 / EXPERTISE</small>
      <h2>
        Tools in <em>practice</em>
      </h2>
      <div className="toolkit">
        <div id="skills">
          {Object.keys(toolsUsed).map((name) => (
            <button
              key={name}
              aria-pressed={skill === name}
              onClick={() => select(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="example" aria-live="polite">
          <b>{skill}</b>
          <p>{toolsUsed[skill]}</p>
          <a className="link" href="#projects">
            Explore the projects ↗
          </a>
        </div>
      </div>
    </section>
  );
}
