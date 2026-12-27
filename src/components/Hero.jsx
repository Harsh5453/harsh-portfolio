import React, { useState, useEffect } from "react";
import { ArrowDown, SquareTerminal, Pause, Play } from "lucide-react";
import { toolsUsed } from "../data/toolsUsed";
export default function Hero({ open, pick }) {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("paused", paused);
  }, [paused]);
  function move(e) {
    if (
      paused ||
      e.pointerType !== "mouse" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--x",
      ((e.clientX - box.left) / box.width - 0.5) * 14 + "px",
    );
    e.currentTarget.style.setProperty(
      "--y",
      ((e.clientY - box.top) / box.height - 0.5) * 9 + "px",
    );
  }
  return (
    <>
      <section
        id="home"
        onPointerMove={move}
        onPointerLeave={(e) => e.currentTarget.removeAttribute("style")}
      >
        <div className="intro">
          <div className="badge">
            <i /> Available immediately
          </div>
          <h1>
            Harsh<span>.</span>
          </h1>
          <div className="role">
            <em>Java Backend Developer</em>
          </div>
          <p>
            Based in Delhi, I build REST APIs with Spring Boot and full-stack
            applications with React.
          </p>
          <div className="actions">
            <a className="pill blue" href="#projects">
              View projects <ArrowDown />
            </a>
            <button
              className="pill glass"
              id="open"
              onClick={() => open("terminal")}
            >
              <SquareTerminal /> Terminal
            </button>
            <button className="resumeLink" onClick={() => open("resume")}>
              Résumé ↗
            </button>
          </div>
        </div>
        <div className="photo">
          <button
            className="computer"
            aria-label="Open interactive computer terminal"
            onClick={() => open("terminal")}
          >
            <img
              src="/desk.webp"
              alt="Laptop running a code editor in a sunlit workspace"
            />
          </button>
          <button
            className="motion"
            aria-label={paused ? "Resume animation" : "Pause animation"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        </div>
      </section>
      <div className="stack">
        {Object.keys(toolsUsed)
          .slice(0, 7)
          .map((name, i) => (
            <button key={name} onClick={() => pick(name)}>
              <span>
                <img className="logo" src={"/icons/" + i + ".svg"} alt="" />
                {name}
              </span>
            </button>
          ))}
      </div>
    </>
  );
}
