import React, { useState } from "react";
import { base } from "../api";
const projects = [
  {
    name: "ShareUp",
    type: "Peer-to-peer rentals",
    technologies: ["Spring Boot", "MySQL", "MongoDB", "React"],
  },
  {
    name: "GymOS",
    type: "Gym operations prototype",
    technologies: ["React", "Vite"],
  },
  {
    name: "LeadVexa",
    type: "AI receptionist concept",
    technologies: ["React", "Tailwind"],
  },
];
const samples = {
  "/api/developer/harsh": {
    name: "Harsh",
    role: "Java Backend Developer",
    city: "Delhi",
    availability: "Immediate",
    skills: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "MySQL",
      "MongoDB",
      "React",
    ],
  },
  "/api/projects": projects,
  ...Object.fromEntries(
    projects.map((p) => ["/api/projects/" + p.name.toLowerCase(), p]),
  ),
  "/api/projects/missing": { error: "Project not found" },
};
export default function ApiLab() {
  const [path, select] = useState(Object.keys(samples)[0]);
  const [status, setStatus] = useState("Example");
  const [result, setResult] = useState(JSON.stringify(samples[path], null, 2));
  const [copy, setCopy] = useState("Copy");
  const busy = status === "Sending…";
  async function send() {
    const start = performance.now();
    if (base) {
      setStatus("Sending…");
      try {
        const r = await fetch(base + path, {
          signal: AbortSignal.timeout(15000),
        });
        const data = await r.json();
        setStatus(
          r.status + " · " + Math.round(performance.now() - start) + " ms",
        );
        setResult(JSON.stringify(data, null, 2));
        return;
      } catch {
        setStatus("Server unavailable · sample");
      }
    } else setStatus((path.endsWith("missing") ? "404" : "200") + " · sample");
    setResult(JSON.stringify(samples[path], null, 2));
  }
  async function copyOutput() {
    try {
      await navigator.clipboard.writeText(result);
      setCopy("Copied");
    } catch {
      const r = document.createRange();
      r.selectNodeContents(document.getElementById("result"));
      getSelection().removeAllRanges();
      getSelection().addRange(r);
      setCopy("Selected");
    }
    setTimeout(() => setCopy("Copy"), 1600);
  }
  return (
    <section id="lab" className="wrap band">
      <small>04 / DEVELOPER TOOLS</small>
      <h2>
        API <em>playground</em>
      </h2>
      <div className="lab">
        <div>
          <p>
            {base
              ? "Send a request to my Java Spring Boot API."
              : "Explore the API with sample responses."}
          </p>
          <label>
            Endpoint
            <select
              id="endpoint"
              disabled={busy}
              value={path}
              onChange={(e) => {
                select(e.target.value);
                setStatus("Ready");
                setResult("GET " + e.target.value);
              }}
            >
              {Object.keys(samples).map((url) => (
                <option key={url}>{url}</option>
              ))}
            </select>
          </label>
          <button
            className="pill blue"
            id="send"
            onClick={send}
            disabled={busy}
          >
            Send GET request ↗
          </button>
          <p className="hint">Try the missing project to see a 404 response.</p>
        </div>
        <div className="response">
          <div>
            <b>JSON</b>
            <span role="status" id="status">
              {status}
            </span>
            <button onClick={copyOutput}>{copy}</button>
          </div>
          <pre id="result" tabIndex={0}>
            {result}
          </pre>
        </div>
      </div>
    </section>
  );
}
