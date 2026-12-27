import React, { useState, useEffect, useCallback, useRef } from "react";
import { fetchStats, validStats } from "../api";
import snapshot from "../data/snapshot.json";
import { links } from "../data/profile";

const cacheKey = "harsh-daily-portfolio-v1";
function latest(prev, next) {
  return Object.fromEntries(
    Object.keys(snapshot).map((k) => [
      k,
      Date.parse(prev[k].updated) > Date.parse(next[k].updated)
        ? prev[k]
        : next[k],
    ]),
  );
}
function initial() {
  try {
    const data = JSON.parse(localStorage.getItem(cacheKey));
    if (validStats(data)) return latest(snapshot, data);
  } catch {}
  return snapshot;
}
function stamp(row) {
  return (
    "Updated " +
    new Date(row.updated).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
    }) +
    " IST"
  );
}
function Bar({ name, num, total }) {
  return (
    <div className="meter">
      <span>{name}</span>
      <div>
        <span style={{ width: (num / Math.max(1, total)) * 100 + "%" }} />
      </div>
      {num}
    </div>
  );
}
function useActivity() {
  const [data, setData] = useState(initial),
    [state, setState] = useState("idle");
  const fetching = useRef(false),
    checked = useRef(0);
  const refresh = useCallback(async () => {
    if (fetching.current) return;
    fetching.current = true;
    setState("loading");
    try {
      const next = await fetchStats();
      setData((prev) => latest(prev, next));
      setState("ready");
    } catch {
      setState("cached");
    } finally {
      fetching.current = false;
      checked.current = Date.now();
    }
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(cacheKey, JSON.stringify(data));
    } catch {}
  }, [data]);
  useEffect(() => {
    refresh();
    const recheck = () => {
      if (!document.hidden && Date.now() - checked.current >= 55 * 60000)
        refresh();
    };
    const id = setInterval(recheck, 3600000);
    document.addEventListener("visibilitychange", recheck);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", recheck);
    };
  }, [refresh]);
  return { data, state, refresh };
}
export default function Activity() {
  const {
    data: { github, calendar, leetcode },
    state,
    refresh,
  } = useActivity();
  const days = calendar.data,
    counts = leetcode.data.submitStatsGlobal.acSubmissionNum;
  const total = counts.find((x) => x.difficulty === "All").count;
  const languages = new Map();
  let classified = 0;
  for (const p of github.data)
    if (p.language) {
      languages.set(p.language, (languages.get(p.language) || 0) + 1);
      classified++;
    }
  return (
    <section id="activity" className="wrap">
      <small>05 / ACTIVITY</small>
      <h2>
        Code &amp; <em>practice</em>
      </h2>
      <div className="metrics">
        <div className="panel">
          <div className="between">
            <a href={links.github}>GitHub ↗</a>
            <button
              id="refresh"
              disabled={state === "loading"}
              onClick={refresh}
            >
              {state === "loading" ? "Checking…" : "Refresh ↻"}
            </button>
          </div>
          <h3>{github.data.length} public repositories</h3>
          <div id="heat" aria-label="GitHub contribution levels">
            {days.map(([date, lvl]) => (
              <span
                key={date}
                title={date + " · Level " + lvl + "/4"}
                style={{
                  background: [
                    "#b5c6b83d",
                    "#bad7b7",
                    "#70af87",
                    "#368564",
                    "#175236",
                  ][lvl],
                }}
              />
            ))}
          </div>
          <p>
            GitHub contributions · {days[0][0]} to {days.at(-1)[0]} ·{" "}
            {stamp(calendar)}
          </p>
          <h4>Latest pushes</h4>
          <div id="pushes">
            {github.data.slice(0, 3).map((r) => (
              <a
                key={r.name}
                href={links.github + "/" + encodeURIComponent(r.name)}
              >
                {r.name} ↗<time>{r.pushed_at.slice(0, 10)}</time>
              </a>
            ))}
          </div>
          <p>{stamp(github)}</p>
        </div>
        <div className="panel">
          <a href={links.leetcode}>LeetCode ↗</a>
          <h3 id="solved">{total} problems solved</h3>
          <div id="bars">
            {counts
              .filter((x) => x.difficulty !== "All")
              .map((x) => (
                <Bar
                  key={x.difficulty}
                  name={x.difficulty}
                  num={x.count}
                  total={total}
                />
              ))}
          </div>
          <b>{leetcode.data.userCalendar.streak}-day streak</b>
          <p>{stamp(leetcode)}</p>
        </div>
      </div>
      <p role="status" id="refreshInfo" className="hint">
        {state === "cached"
          ? "Showing the last saved activity."
          : state === "ready"
            ? "Showing the latest available figures from the daily feed."
            : ""}
      </p>
      <details>
        <summary>Repository language breakdown</summary>
        <p>Each repository with a detected primary language counts once.</p>
        {[...languages]
          .sort((a, b) => b[1] - a[1])
          .map(([name, num]) => (
            <Bar key={name} name={name} num={num} total={classified} />
          ))}
      </details>
    </section>
  );
}
