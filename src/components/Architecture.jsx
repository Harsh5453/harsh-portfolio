import React, { useState } from "react";
import { flows } from "../data/flows";
export default function Architecture() {
  const [step, set] = useState(0);
  const [, service, storage, title, explanation] = flows[step];
  return (
    <section id="architecture" className="wrap">
      <small>03 / SHAREUP</small>
      <h2>
        Inside a <em>rental</em>
      </h2>
      <p className="sub">
        Follow a camera rental from sign-in to return. Select a step to trace
        the request.
      </p>
      <div className="trace">
        <div id="steps">
          {flows.map(([label], i) => (
            <button
              key={label}
              aria-pressed={step === i}
              onClick={() => set(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="route">
          <span>React client</span>
          <i />
          <span>{service}</span>
          <i />
          <span>{storage}</span>
        </div>
        <div className="traceText" aria-live="polite" key={step}>
          <b>{title}</b>
          <p id="flow">{explanation}</p>
        </div>
      </div>
      <details>
        <summary>Data model and authentication</summary>
        <p>
          Accounts and roles live in MySQL. A MongoDB listing stores the owner
          ID and availability. Each rental links an item to a borrower and an
          owner.
        </p>
        <p>
          The React client sends a bearer token. Spring Security checks the
          token and role. Approving a request also requires ownership of the
          item.
        </p>
      </details>
    </section>
  );
}
