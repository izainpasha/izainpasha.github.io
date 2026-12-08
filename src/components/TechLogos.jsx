import { tech } from "../data.js";
import { logos } from "../tech-logos.js";

// Brand logos from Simple Icons (CC0), stored as paths in tech-logos.js. Tools without an official
// mark there (Liquid, Polaris, Adobe XD) get a text tile instead of someone else's logo.

// Brand colours too dark to read on the navy background stay in the light default on hover.
const readable = (hex) => {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.28;
};

export default function TechLogos() {
  return (
    <ul className="logos" aria-label="Technologies">
      {tech.map((t) => {
        const icon = logos[t.name];
        const hover = icon && readable(icon.hex) ? `#${icon.hex}` : "var(--amber)";
        return (
          <li key={t.name} className="logo" style={{ "--brand": hover }}>
            {icon ? (
              <svg className="logo-mark" viewBox="0 0 24 24" aria-hidden="true">
                <path d={icon.path} />
              </svg>
            ) : (
              <span className="logo-mark logo-text" aria-hidden="true">{t.mark}</span>
            )}
            <span className="logo-name">{t.name}</span>
          </li>
        );
      })}
    </ul>
  );
}
