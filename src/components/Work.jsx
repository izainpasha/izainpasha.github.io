import { useEffect, useMemo, useRef, useState } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "../lib/gsap.js";
import { all, kinds } from "../work.js";
import ProjectDialog from "./ProjectDialog.jsx";

const PAGE = 36;
const industries = [...new Set(all.map((i) => i.industry).filter(Boolean))].sort();
const count = (test) => all.filter(test).length;
const kindById = Object.fromEntries(kinds.map((k) => [k.id, k]));
const HELP = "commands: all · shopify · apps · web · figma · open <name> · clear · contact. Anything else searches names, industries and stacks.";

const matches = (item, q) =>
  !q || [item.name, item.industry, item.stack, item.summary, item.kind, item.platform].some((v) => v && v.toLowerCase().includes(q));

// Screenshot with its own aspect ratio (Figma boards vary), clamped so no tile is a sliver.
function TileImage({ item }) {
  const ratio = item.w && item.h ? Math.min(1.9, Math.max(0.7, item.w / item.h)) : 1.6;
  const small = item.image.replace(".webp", "-640.webp");
  return (
    <span className="tile-img" style={{ aspectRatio: ratio }}>
      <img src={small} srcSet={`${small} 640w, ${item.image} 1200w`} sizes="(min-width: 1200px) 300px, (min-width: 700px) 33vw, 50vw" alt="" loading="lazy" decoding="async" />
    </span>
  );
}

export default function Work() {
  const root = useRef(null);
  const input = useRef(null);
  const [kind, setKind] = useState("all");
  const [industry, setIndustry] = useState("all");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const [echo, setEcho] = useState("");
  const [open, setOpen] = useState(null);

  const q = query.trim().toLowerCase();
  const shown = useMemo(
    () => all.filter((i) => kindById[kind].test(i) && (industry === "all" || i.industry === industry) && matches(i, q)),
    [kind, industry, q]
  );
  const page = shown.slice(0, limit);

  const reset = () => {
    setKind("all");
    setIndustry("all");
    setQuery("");
    setLimit(PAGE);
  };

  // Deep links: #work/<slug> opens that project.
  useEffect(() => {
    const fromHash = () => {
      const m = location.hash.match(/^#work\/(.+)$/);
      if (m) setOpen(all.find((i) => i.slug === decodeURIComponent(m[1])) || null);
    };
    fromHash();
    addEventListener("hashchange", fromHash);
    return () => removeEventListener("hashchange", fromHash);
  }, []);

  const openItem = (item) => {
    setOpen(item);
    history.replaceState(null, "", `#work/${item.slug}`);
  };
  const closeItem = () => {
    setOpen(null);
    history.replaceState(null, "", "#work");
  };

  // Enter runs a command; typing alone already filters live.
  const run = (e) => {
    e.preventDefault();
    const raw = query.trim();
    const cmd = raw.toLowerCase().replace(/^(ls|cd)\s+/, "").replace(/^\.\//, "");
    if (!cmd) return setEcho(HELP);
    if (cmd === "help" || cmd === "?") {
      setQuery("");
      return setEcho(HELP);
    }
    if (cmd === "clear" || cmd === "reset") {
      reset();
      return setEcho("cleared. showing everything.");
    }
    if (cmd === "contact" || cmd === "mail") {
      setQuery("");
      document.getElementById("contact")?.scrollIntoView();
      return setEcho("opening contact…");
    }
    if (kindById[cmd]) {
      setKind(cmd);
      setQuery("");
      setLimit(PAGE);
      return setEcho(`${count(kindById[cmd].test)} results for ${cmd}`);
    }
    const target = cmd.startsWith("open ") ? cmd.slice(5).trim() : null;
    if (target !== null) {
      const hit = all.find((i) => i.name.toLowerCase().includes(target));
      if (hit) {
        setQuery("");
        openItem(hit);
        return setEcho(`opened ${hit.name}`);
      }
      return setEcho(`open: no project matches "${target}"`);
    }
    setEcho(shown.length ? `${shown.length} results for "${raw}"` : `zsh: no matches for "${raw}"`);
  };

  // CRT scanline wipe as tiles come into view; re-runs when the result set changes.
  const key = `${kind}|${industry}|${q}|${limit}`;
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => scanIn(root.current));
    },
    { scope: root, dependencies: [key], revertOnUpdate: true }
  );

  return (
    <section className="work" id="work" aria-labelledby="work-title" ref={root}>
      <div className="wrap">
        <div className="section-head">
          <p className="cmd-label" aria-hidden="true">$ ls ./work --all</p>
          <h2 id="work-title">Everything I've built and designed</h2>
          <p className="section-note">
            Shopify stores and apps, WordPress and Webflow sites, custom web apps and Figma design files, in one
            list. Pick a tile for the details and links.
          </p>
        </div>

        <div className="console">
          <form className="cmdbar" onSubmit={run} role="search">
            <label htmlFor="work-cmd" className="cmdbar-ps1">
              <span aria-hidden="true">zain@work:~$</span>
              <span className="visually-hidden">Filter the work, or type a command such as shopify, figma or help</span>
            </label>
            <input
              ref={input}
              id="work-cmd"
              className="cmdbar-input"
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE);
                setEcho("");
              }}
              placeholder="type a brand, industry or command (try: figma, apps, help)"
              autoComplete="off"
              spellCheck="false"
              aria-describedby="work-echo"
            />
            <button type="submit" className="cmdbar-run">run</button>
          </form>
          <p id="work-echo" className="cmdbar-echo" aria-live="polite">
            {echo || `${shown.length} of ${all.length} projects`}
          </p>

          <div className="filters">
            <div className="chips" role="group" aria-label="Filter by type">
              {kinds.map((k) => (
                <button
                  key={k.id}
                  type="button"
                  className="chip"
                  aria-pressed={kind === k.id}
                  onClick={() => {
                    setKind(k.id);
                    setLimit(PAGE);
                    setEcho("");
                  }}
                >
                  {k.label} <span className="chip-count">{count(k.test)}</span>
                </button>
              ))}
            </div>
            <label className="industry" htmlFor="work-industry">
              <span>--industry</span>
              <select id="work-industry" value={industry} onChange={(e) => { setIndustry(e.target.value); setLimit(PAGE); }}>
                <option value="all">all</option>
                {industries.map((i) => (
                  <option key={i} value={i}>{i.toLowerCase()}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {shown.length === 0 ? (
          <div className="empty">
            <p>zsh: no matches. Try a brand name, an industry, or one of: shopify, apps, web, figma.</p>
            <button type="button" className="btn" onClick={() => { reset(); setEcho(""); input.current?.focus(); }}>clear filters</button>
          </div>
        ) : (
          <ul className="wall">
            {page.map((item) => (
              <li key={item.slug} className="wall-item">
                <button type="button" className={`tile${item.featured ? " is-featured" : ""}`} onClick={() => openItem(item)}>
                  <TileImage item={item} />
                  <span className="tile-cap">
                    <span className="tile-name">{item.name}</span>
                    <span className="tile-meta">
                      <span className={`tag tag-${item.kind.toLowerCase()}`}>{item.kind.toLowerCase()}</span>
                      {item.featured && <span className="tag tag-case">case study</span>}
                      {item.figma && item.kind !== "Figma" && <span className="tag tag-figma">+figma</span>}
                      {item.industry && <span className="tile-industry">{item.industry}</span>}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {limit < shown.length && (
          <div className="more">
            <button type="button" className="btn" onClick={() => setLimit((l) => l + PAGE * 2)}>
              ls --more <span className="chip-count">{shown.length - limit} left</span>
            </button>
          </div>
        )}
      </div>

      <ProjectDialog item={open} onClose={closeItem} />
    </section>
  );
}

// Tiles wipe in top to bottom in a few hard steps, like a CRT drawing scanlines.
function scanIn(scope) {
  const tiles = scope.querySelectorAll(".tile");
  if (!tiles.length) return;
  ScrollTrigger.batch(tiles, {
    start: "top 92%",
    once: true,
    onEnter: (batch) =>
      gsap.fromTo(
        batch,
        { clipPath: "inset(0% 0% 100% 0%)", filter: "brightness(1.8)" },
        { clipPath: "inset(0% 0% 0% 0%)", filter: "brightness(1)", duration: 0.45, ease: "steps(9)", stagger: 0.05, clearProps: "clipPath,filter" }
      ),
  });
}
