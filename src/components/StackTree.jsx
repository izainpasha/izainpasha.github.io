import { stack, tech } from "../data.js";
import { logos } from "../tech-logos.js";

// Brand logos from Simple Icons (CC0), stored as paths in tech-logos.js. Tools without an official
// mark there (Liquid, Polaris, Adobe XD, Monday) get a text tile instead of someone else's logo.

const techByName = Object.fromEntries(tech.map((t) => [t.name, t]));

// Brand colours too dark to read on the navy background fall back to the page's text colour.
const readable = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.replace("#", "").slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.3;
};
const colourOf = (name) => {
  const hex = logos[name]?.hex ?? techByName[name]?.bg?.replace("#", "");
  return hex && readable(hex) ? `#${hex}` : "var(--text)";
};

function Tile({ name }) {
  const icon = logos[name];
  return (
    <li className="pkg" style={{ "--brand": colourOf(name) }}>
      {icon ? (
        <svg className="pkg-mark" viewBox="0 0 24 24" aria-hidden="true">
          <path d={icon.path} />
        </svg>
      ) : (
        <span className="pkg-mark pkg-text" aria-hidden="true">{techByName[name]?.mark ?? name[0]}</span>
      )}
      <span className="pkg-name">{name}</span>
    </li>
  );
}

// The stack as `npm ls --depth=1`: one branch per group, each with a row of logo tiles.
export default function StackTree() {
  const total = stack.reduce((n, g) => n + g.items.length, 0);
  return (
    <figure className="term npm">
      <figcaption className="term-bar">
        <span className="term-dots" aria-hidden="true"><i /><i /><i /></span>
        <span>zsh — npm ls --depth=1</span>
      </figcaption>
      <div className="term-body npm-body">
        <p className="term-line" aria-hidden="true">
          <span className="ps1">$</span> npm ls --depth=1
        </p>
        <p className="npm-root">
          zain-pasha <span className="term-dim">({total} packages, {stack.length} groups)</span>
        </p>
        <ul className="npm-groups">
          {stack.map((g, i) => (
            <li key={g.group} className="npm-group">
              <p className="npm-branch">
                <span className="npm-glyph" aria-hidden="true">{i === stack.length - 1 ? "└─┬" : "├─┬"}</span>
                <span className="npm-label">{g.group}</span>
                <span className="npm-count">{g.items.length}</span>
              </p>
              <ul className="npm-pkgs" aria-label={g.group.replace(/-/g, " ")}>
                {g.items.map((name) => <Tile key={name} name={name} />)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
