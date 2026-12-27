import React, { useRef, useState, useLayoutEffect } from "react";
import projects from "../data/projects.json";
import { links, sections, education } from "../data/profile";
import { toolsUsed } from "../data/toolsUsed";

const shortcuts = [
  "help",
  "about",
  "skills",
  "projects",
  "education",
  "contact",
  "linkedin",
  "github",
  "clear",
];
const aliases = {
  whoami: "about",
  bio: "about",
  stack: "skills",
  work: "projects",
  ls: "projects",
  socials: "contact",
  cls: "clear",
  quit: "exit",
  "?": "help",
};
const names = projects.map((p) => p.name.toLowerCase());
const commands = [
  ...shortcuts,
  ...Object.keys(links),
  "history",
  "exit",
  "resume",
  "theme dark",
  "theme light",
  "api",
  ...names,
  ...names.map((n) => "project " + n),
  ...Object.keys(sections).map((s) => "go " + s),
];
const answers = {
  about:
    "I’m Harsh, a Java backend developer based in Delhi and a C-DAC Noida graduate.",
  education: education.map((row) => row.join(" · ")).join("\n"),
  skills: Object.keys(toolsUsed).join(" · "),
  help: "Explore · about, education, skills, projects, project shareup, api, resume\nConnect · contact, github, linkedin, leetcode\nNavigate · go projects, go contact, go about\nOptions · theme dark, theme light, history, clear, exit\nUse ↑ ↓ to recall commands and Tab to complete.",
};
export default function Terminal({ history, open, go, theme }) {
  const [lines, setLines] = useState([
    "Hi, I’m Harsh. Type help or choose a command below.",
  ]);
  const input = useRef(),
    log = useRef(),
    cursor = useRef(history.length),
    draft = useRef("");
  useLayoutEffect(() => {
    log.current.scrollTop = log.current.scrollHeight;
  }, [lines]);
  function run(value) {
    const raw = value.trim().toLowerCase().replace(/\s+/g, " ");
    const cmd = Object.hasOwn(aliases, raw) ? aliases[raw] : raw;
    input.current.value = "";
    input.current.focus();
    if (!cmd) return;
    if (history.at(-1) !== raw) history.push(raw);
    if (history.length > 50) history.shift();
    cursor.current = history.length;
    draft.current = "";
    if (cmd === "exit") return open(null);
    if (cmd === "clear") return setLines([]);
    if (cmd === "resume") return open("resume");
    if (cmd === "api") return go("lab");
    if (cmd.startsWith("go ") && Object.hasOwn(sections, cmd.slice(3)))
      return go(cmd.slice(3));
    const target = cmd
      .replace(/^project /, "")
      .replace(/^leadflow$/, "leadvexa");
    const project = projects[names.indexOf(target)];
    if (cmd.startsWith("project ") && project) return open(project);
    let answer = "Unknown command. Try help.";
    if (Object.hasOwn(answers, cmd)) answer = answers[cmd];
    else if (cmd === "history") answer = history.join(" → ");
    else if (["theme dark", "theme light"].includes(cmd)) {
      theme(cmd.endsWith("dark"));
      answer = "Theme updated.";
    } else if (cmd === "contact" || Object.hasOwn(links, cmd))
      answer = Object.entries(links)
        .filter(([key]) => cmd === "contact" || key === cmd)
        .map(([label, href]) => (
          <a key={label} href={href} rel="noreferrer" target="_blank">
            {label === "email" ? href.slice(7) : label} ↗
          </a>
        ));
    else if (cmd === "projects" || project)
      answer = (project ? [project] : projects).map((p) => (
        <div key={p.name}>
          <a href={p.url} rel="noreferrer" target="_blank">
            {p.name} ↗
          </a>
          {p.description}
        </div>
      ));
    setLines((old) => [
      ...old.slice(-49),
      <>
        <div className="echo">❯ {raw}</div>
        {answer}
      </>,
    ]);
  }
  function key(e) {
    if (e.nativeEvent.isComposing) return;
    const field = input.current;
    if (e.key === "Enter") {
      e.preventDefault();
      run(field.value);
    }
    if (e.key === "Tab" && !e.shiftKey && field.value) {
      const matches = [...new Set(commands)].filter((c) =>
        c.startsWith(field.value.toLowerCase()),
      );
      if (matches.length === 1 && matches[0] !== field.value) {
        e.preventDefault();
        field.value = matches[0];
      }
    }
    if (["ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      if (cursor.current === history.length) draft.current = field.value;
      cursor.current = Math.max(
        0,
        Math.min(
          history.length,
          cursor.current + (e.key === "ArrowUp" ? -1 : 1),
        ),
      );
      field.value = history[cursor.current] ?? draft.current;
    }
  }
  return (
    <div className="shell">
      <div className="log" ref={log} role="log">
        {lines.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>
      <div className="prompt">
        ❯
        <input
          ref={input}
          aria-label="Terminal command"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={50}
          onKeyDown={key}
          placeholder="Type help"
        />
        <button className="run" onClick={() => run(input.current.value)}>
          Run ↵
        </button>
      </div>
      <div className="commands">
        {shortcuts.map((cmd) => (
          <button key={cmd} onClick={() => run(cmd)}>
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
