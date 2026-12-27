import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun } from "lucide-react";
import { links, sections } from "../data/profile";

export default function Header({ open, dark, theme }) {
  const [menu, toggle] = useState(false);
  const [active, setActive] = useState("home");
  const progress = useRef(),
    header = useRef();
  useEffect(() => {
    function scroll() {
      const distance = document.documentElement.scrollHeight - innerHeight;
      progress.current.style.transform =
        "scaleX(" + scrollY / Math.max(1, distance) + ")";
      header.current.classList.toggle("stuck", scrollY > 40);
      const current = Object.keys(sections)
        .filter(
          (id) =>
            document.getElementById(id).getBoundingClientRect().top <=
            innerHeight * 0.36,
        )
        .at(-1);
      setActive(scrollY >= distance - 2 ? "contact" : current || "home");
    }
    function outside(e) {
      if (!header.current.contains(e.target)) toggle(false);
    }
    function escape(e) {
      if (e.key === "Escape") toggle(false);
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <>
      <div className="progress" ref={progress} />
      <header ref={header}>
        <a className="brand" href="#home" aria-label="Harsh home">
          H<span>.</span>
        </a>
        <nav id="links" className={menu ? "open" : ""}>
          {Object.entries(sections)
            .filter(([k]) => !["architecture", "expertise"].includes(k))
            .map(([id, label]) => (
              <a
                key={id}
                href={"#" + id}
                className={
                  (active === id ? "active " : "") +
                  (id === "contact" ? "navcontact" : "")
                }
                onClick={() => toggle(false)}
              >
                {label}
              </a>
            ))}
        </nav>
        <div className="tools">
          <button
            id="quick"
            aria-label="Quick navigation"
            onClick={() => {
              toggle(false);
              open("quick");
            }}
          >
            Ctrl K
          </button>
          <button
            id="theme"
            aria-label="Toggle dark mode"
            aria-pressed={dark}
            onClick={() => theme(!dark)}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          {["linkedin", "github"].map((id, i) => (
            <a
              key={id}
              href={links[id]}
              target="_blank"
              rel="noreferrer"
              aria-label={id + " profile"}
            >
              <img className="logo" src={"/icons/" + (i + 7) + ".svg"} alt="" />
            </a>
          ))}
          <a className="pill dark" href="#contact">
            Let’s talk <ArrowUpRight />
          </a>
          <button
            className="mobile"
            aria-label="Menu"
            aria-expanded={menu}
            aria-controls="links"
            onClick={() => toggle(!menu)}
          >
            <Menu />
          </button>
        </div>
      </header>
    </>
  );
}
