"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import Clip from "./Clip";
import s from "./BuiltList.module.css";

const GITHUB = "https://github.com/sithija-jayasinghe";

type Item = {
  line: string;
  name: string;
  /** A shorter name for the list. */
  shortName?: string;
  text: string;
  points: string[];
  part?: string;
  tech: string;
  /** Real screenshots only. Leave out when there isn't one. */
  image?: { src: string; width: number; height: number; alt: string };
  /** A real recording to play in place of the picture. */
  clip?: string;
  href?: string;
  link?: string;
  /** Somewhere to try or install it. */
  live?: { href: string; label: string };
};

const groups: { title: string; items: Item[] }[] = [
  {
    title: "At Acumen Intelligence",
    items: [
      {
        line: "A company’s contacts, kept in order",
        name: "Company CRM",
        text: "The system where the company keeps its contacts and tracks its targets.",
        points: [
          "Imports contact lists and finds people who are already saved",
          "Gives each person access only to what their role needs",
          "Tracks targets and results",
        ],
        part: "I’m one of a small team. I work on data import, removing duplicates, permissions, database changes and releases.",
        tech: "Vue, Pinia, Node.js, Express, MySQL, Docker, Jenkins",
      },
      {
        line: "Design feedback, pinned in place",
        name: "Client review portal",
        text: "Clients review email and web page designs in one place, instead of describing changes in long email threads.",
        points: [
          "Clients pin comments on the exact spot they mean",
          "New versions can be uploaded and reviewed again",
          "Clients approve the work there, and the team gets an email",
        ],
        part: "I built it from scratch.",
        tech: "React, TypeScript, Python",
      },
      {
        line: "A staff app for iPhone and Android",
        name: "Staff app",
        text: "The app Acumen’s staff use on their phones for everyday work.",
        points: [
          "Log activities with photos, and see a weekly leaderboard",
          "Book conference rooms and request leave",
          "Read notices and look up colleagues",
        ],
        part: "I build it and release it on the App Store and Google Play.",
        tech: "Flutter, Dart, Firebase",
      },
      {
        line: "Email reports that ignore bots",
        name: "Email analytics",
        text: "Shows who opened and clicked each email. Security scanners often click links before a person does, so it finds those clicks and marks them.",
        points: [
          "Updates live as people open and click",
          "Shows the activity of each contact",
          "Keeps encrypted backups in a separate place",
        ],
        part: "I built it from scratch, and proved its backups work by doing a full restore.",
        tech: "Python, Flask, SQLite, Docker",
      },
    ],
  },
  {
    title: "With a team",
    items: [
      {
        line: "Construction projects, kept on budget",
        name: "BuildFlow",
        text: "One system for construction companies to run their projects, people and budgets.",
        points: [
          "Shows the progress of each project on a live dashboard",
          "Tracks spending against the budget",
          "Gives each role its own level of access",
        ],
        part: "I led the ten developers from March 2025 to December 2026. I designed the system, its APIs and its database, ran the sprints, and connected the frontend and backend work.",
        tech: "Angular, TypeScript, Spring Boot, MySQL",
      },
      {
        line: "Waiting times at a government office",
        name: "Department of Motor Traffic time study",
        shortName: "DMT app",
        text: "Guides people through the seven steps of transferring a vehicle, and times each one to find the delays. Made to replace timing on paper.",
        points: [
          "Times the wait and the service separately at every counter",
          "Checks people’s documents before they queue",
          "Works on a phone, in English, Sinhala and Tamil",
        ],
        part: "I built the app as part of a 14-person iCET team, and the department accepted it for testing and use.",
        tech: "JavaScript, Google Apps Script, Google Sheets",
        image: { src: "/work/dmt-timer.png", width: 1180, height: 710, alt: "Part of the app with sample details: a car transfer, and a button that starts the waiting timer" },
        href: `${GITHUB}/DMT`,
        link: "Time study app on GitHub",
        live: { href: "https://sithija-jayasinghe.github.io/DMT/", label: "Try the time study app" },
      },
    ],
  },
  {
    title: "On my own",
    items: [
      {
        line: "House rules for AI coding agents",
        name: "Race Control",
        text: "When a whole team uses AI coding agents, nobody sees everything the agents do. Race Control gives the team lead that view.",
        points: [
          "Shows every agent’s work live",
          "Blocks actions the team has ruled out, such as editing secret settings",
          "Holds risky actions until the lead approves them, even from a phone",
          "Warns when two agents are changing the same file",
        ],
        part: "It’s still in development.",
        tech: "TypeScript, Fastify, WebSockets, React, PostgreSQL",
        image: { src: "/work/race-control.jpg", width: 1280, height: 800, alt: "Race Control’s live view with sample data: five developers’ agents on a map, a yellow flag for two of them in the same file, and a database change waiting for approval" },
        href: `${GITHUB}/race-control`,
        link: "Race Control on GitHub",
      },
      {
        line: "Proof that a backup works",
        name: "Recoverproof",
        text: "A backup job that says “success” only proves the backup ran. Recoverproof tests whether you could really get your app back.",
        points: [
          "Restores the backup in a separate, safe place",
          "Checks that the data is complete and recent",
          "Starts the app on it, cut off from the internet, and checks that its pages load",
          "Counts any check that can’t run as a failure",
        ],
        part: "It’s an early version. It supports SQLite databases, and testing a whole app needs Linux.",
        tech: "Go, Docker, SQLite, Litestream",
        image: { src: "/work/recoverproof.png", width: 960, height: 420, alt: "Recording of Recoverproof in a terminal, with sample data: a backup script reports success, but the check fails because the backup is old and missing orders. After the script is fixed, all nine checks pass" },
        clip: "/work/recoverproof.mp4",
        href: `${GITHUB}/recoverproof`,
        link: "Recoverproof on GitHub",
      },
      {
        line: "An iPhone that controls a Mac",
        name: "mac-dock",
        text: "Turns an iPhone on a stand into a control panel for the Mac beside it.",
        points: ["Shows the day’s plan, pull requests and coding sessions", "Opens apps and controls volume, lock and sleep"],
        tech: "Node.js, Express, JavaScript",
        image: { src: "/work/mac-dock.png", width: 800, height: 370, alt: "Recording of mac-dock on an iPhone, with sample data: adding a task, allowing a request, checking pull requests and changing the volume" },
        clip: "/work/mac-dock.mp4",
        href: `${GITHUB}/mac-dock`,
        link: "mac-dock on GitHub",
      },
      {
        line: "Coding errors in plain English",
        name: "errbuddy",
        text: "Put it in front of any command. If the command fails, it explains what went wrong, why, and how to fix it.",
        points: ["Runs the AI on your own computer by default", "Published on npm as error-solution-ai-buddy, with a VS Code extension"],
        tech: "Node.js, Ollama, Gemini",
        image: { src: "/work/errbuddy.png", width: 960, height: 600, alt: "Recording of errbuddy in a terminal, explaining a JavaScript TypeError and how to fix it" },
        clip: "/work/errbuddy.mp4",
        href: `${GITHUB}/error-solution-ai-buddy`,
        link: "errbuddy on GitHub",
        live: { href: "https://www.npmjs.com/package/error-solution-ai-buddy", label: "Install from npm" },
      },
      {
        line: "250 free parts for websites",
        name: "Shades By Jay",
        text: "A library of buttons, cards, forms, loaders and other website parts that anyone can copy and use.",
        points: ["Copy the HTML and CSS of any part", "Edit a part and see the result before copying it"],
        tech: "HTML, CSS, JavaScript, Supabase",
        image: { src: "/work/shades-by-jay.png", width: 1280, height: 800, alt: "Shades By Jay home page, with categories of website parts" },
        href: `${GITHUB}/Shades-by-Jay-UI-Library`,
        link: "Shades By Jay on GitHub",
        live: { href: "https://sithija-jayasinghe.github.io/Shades-by-Jay-UI-Library/", label: "Browse Shades By Jay" },
      },
    ],
  },
];

/** Open to begin with on wide screens, where the details have their own space. */
const FIRST_OPEN = "mac-dock";
const WIDE = "(min-width: 1000px)";
const isWide = () => window.matchMedia(WIDE).matches;
function onWideChange(callback: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

const HOVER_MS = 130;
/** A little longer than the open and close transition in the CSS. */
const MOVE_MS = 400;
const order = groups.flatMap((group) => group.items.map((item) => item.name));

/**
 * On a phone, a line closing higher up would push the tapped line off screen.
 * Keep it where it was while things move, unless the person scrolls.
 */
function holdInPlace(button: HTMLElement) {
  if (isWide()) return;
  const top = button.getBoundingClientRect().top;
  const start = performance.now();
  const stop = new AbortController();
  for (const type of ["wheel", "touchmove", "keydown"]) window.addEventListener(type, () => stop.abort(), { signal: stop.signal, passive: true });
  function step(now: number) {
    if (stop.signal.aborted) return;
    const moved = button.getBoundingClientRect().top - top;
    if (Math.abs(moved) >= 1) window.scrollBy({ top: moved, behavior: "instant" });
    if (now - start < MOVE_MS) requestAnimationFrame(step);
    else stop.abort();
  }
  requestAnimationFrame(step);
}

export default function BuiltList() {
  const wide = useSyncExternalStore(onWideChange, isWide, () => false);
  // Undefined until the person opens or closes a line.
  const [picked, setOpen] = useState<string | null>();
  const open = picked === undefined ? (wide ? FIRST_OPEN : null) : picked;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Hovering already opened this line, so the first click keeps it and the next one closes it.
  const byHover = useRef(false);
  // Just closed by a click. Stays closed until the mouse leaves the line.
  const closed = useRef<string | null>(null);

  function cancel() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }
  // Resting on a line opens it. Moving right, towards the open details, doesn't.
  function hover(event: PointerEvent, name: string) {
    if (event.pointerType !== "mouse" || !isWide()) return;
    if (open === name || closed.current === name) return;
    if (event.movementX > Math.abs(event.movementY)) return cancel();
    timer.current ??= setTimeout(() => {
      timer.current = null;
      byHover.current = true;
      setOpen(name);
    }, HOVER_MS);
  }

  function pick(button: HTMLElement, name: string) {
    cancel();
    const closing = open === name && !byHover.current;
    byHover.current = false;
    closed.current = closing ? name : null;
    setOpen(closing ? null : name);
    holdInPlace(button);
  }

  return (
    <div className={s.list}>
      {groups.map((group) => (
        <section key={group.title} aria-label={group.title}>
          <h2>{group.title}</h2>
          <ul>
            {group.items.map((item) => {
              const isOpen = open === item.name;
              const id = `built-${item.name.replace(/\W+/g, "-").toLowerCase()}`;
              return (
                <li key={item.name}>
                  <h3 style={{ animationDelay: `${order.indexOf(item.name) * 45}ms` }}>
                    <button
                      type="button"
                      className={s.line}
                      aria-expanded={isOpen}
                      aria-controls={id}
                      onPointerMove={(e) => hover(e, item.name)}
                      onPointerLeave={() => { cancel(); closed.current = null; }}
                      onClick={(e) => pick(e.currentTarget, item.name)}
                    >
                      {item.line} <span className={s.tag}>{item.shortName ?? item.name}</span>
                    </button>
                  </h3>
                  <div id={id} className={s.panel} data-open={isOpen} inert={!isOpen}>
                    <div className={s.details}>
                    {item.image && (item.clip ? (
                      <Clip src={item.clip} poster={item.image.src} width={item.image.width} height={item.image.height} alt={item.image.alt} active={isOpen} />
                    ) : (
                      <div className={s.media}><Image {...item.image} alt={item.image.alt} sizes="(max-width: 1000px) 92vw, 590px" /></div>
                    ))}
                    <p className={s.name}>{item.name}</p>
                    <p>{item.text}</p>
                    <ul className={s.points}>
                      {item.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                    {item.part && <p>{item.part}</p>}
                    <p className={s.tech}>Built with {item.tech}</p>
                    {item.href && (
                      <p className={s.links}>
                        {item.live && <a href={item.live.href}>{item.live.label}</a>}
                        <a href={item.href}>{item.link}</a>
                      </p>
                    )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
