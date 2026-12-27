import React from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import projects from "../data/projects.json";
import { links } from "../data/profile";
function tilt(e) {
  if (
    e.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.classList.contains("paused")
  )
    return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty(
    "--ry",
    ((e.clientX - r.left) / r.width - 0.5) * 10 + "deg",
  );
  e.currentTarget.style.setProperty(
    "--rx",
    ((e.clientY - r.top) / r.height - 0.5) * -10 + "deg",
  );
}
export default function Projects({ open }) {
  return (
    <section id="projects" className="wrap">
      <div className="heading reveal">
        <div>
          <small>01 / PROJECTS</small>
          <h2>
            Selected <em>work</em>
          </h2>
        </div>
        <a className="link" href={links.github}>
          More on GitHub <ArrowUpRight />
        </a>
      </div>
      <div className="grid">
        {projects.map((p) => (
          <article className="reveal" key={p.name}>
            <button
              className="art"
              aria-label={"Explore " + p.name}
              onClick={() => open(p)}
              onPointerMove={tilt}
              onPointerLeave={(e) => e.currentTarget.removeAttribute("style")}
            >
              <img src={p.image} alt={p.alt} />
              <span>
                <Plus />
              </span>
            </button>
            <h3>
              <a href={p.url}>
                {p.name}
                <ArrowUpRight />
              </a>
            </h3>
            <p>{p.description}</p>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <button className="readcase" onClick={() => open(p)}>
              View case study ↗
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
export function CaseStudy({ project: p }) {
  return (
    <>
      <img
        className="capture"
        src={p.screen}
        alt={p.name + " homepage screenshot"}
      />
      {p.story.map((s, i) => (
        <div key={s}>
          {i === p.story.length - 1 && (
            <h3>
              {p.name === "ShareUp" ? "My contribution" : "Design decision"}
            </h3>
          )}
          <p>{s}</p>
        </div>
      ))}
      <a className="link" href={p.repo}>
        Source on GitHub ↗
      </a>
      <a className="pill blue" href={p.url}>
        View live project <ArrowUpRight />
      </a>
    </>
  );
}
