import React, { useState, useEffect, useRef } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects, { CaseStudy } from "./components/Projects";
import Expertise from "./components/Expertise";
import Architecture from "./components/Architecture";
import ApiLab from "./components/ApiLab";
import Activity from "./components/Activity";
import About from "./components/About";
import Contact from "./components/Contact";
import ResumePreview from "./components/ResumePreview";
import Terminal from "./components/Terminal";
import Palette from "./components/Palette";
import Modal from "./components/Modal";

export default function App() {
  const [panel, open] = useState(null);
  const [skill, selectSkill] = useState("Java");
  const [dark, theme] = useState(() => {
    try {
      return localStorage.getItem("harsh-mode") === "dark";
    } catch {
      return false;
    }
  });
  const history = useRef([]);
  useEffect(() => {
    document.documentElement.classList.toggle("night", dark);
    try {
      localStorage.setItem("harsh-mode", dark ? "dark" : "light");
    } catch {}
  }, [dark]);
  useEffect(() => {
    const shortcuts = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open("quick");
      }
    };
    window.addEventListener("keydown", shortcuts);
    const observer = new IntersectionObserver((entries) => {
      for (const item of entries)
        if (item.isIntersecting) {
          item.target.classList.remove("waiting");
          observer.unobserve(item.target);
        }
    });
    document.querySelectorAll(".reveal").forEach((el) => {
      el.classList.add("waiting");
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", shortcuts);
    };
  }, []);
  function go(id) {
    open(null);
    location.hash = id;
    document.getElementById(id)?.scrollIntoView();
  }
  const actions = { open, go, theme };
  const title =
    panel?.name ||
    { resume: "Résumé", terminal: "harsh@delhi ~", quick: "Go to" }[panel];
  return (
    <>
      <Header {...actions} dark={dark} />
      <main>
        <Hero
          open={open}
          pick={(name) => {
            selectSkill(name);
            go("expertise");
          }}
        />
        <Projects open={open} />
        <Expertise skill={skill} select={selectSkill} />
        <Architecture />
        <ApiLab />
        <Activity />
        <About open={open} />
        <Contact />
      </main>
      {panel && (
        <Modal key={title} title={title} close={() => open(null)}>
          {panel === "quick" ? (
            <Palette {...actions} />
          ) : panel === "terminal" ? (
            <Terminal {...actions} history={history.current} />
          ) : panel === "resume" ? (
            <ResumePreview />
          ) : (
            <CaseStudy project={panel} />
          )}
        </Modal>
      )}
    </>
  );
}
