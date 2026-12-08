import { useEffect, useRef } from "react";

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

function ExternalLink({ href, children, className = "btn" }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children} <span aria-hidden="true">↗</span>
      <span className="visually-hidden">(opens in a new tab)</span>
    </a>
  );
}

// Project details in a native modal dialog: focus is trapped while open, Escape closes it,
// and focus returns to the tile that opened it.
export default function ProjectDialog({ item, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (item && !d.open) d.showModal();
    if (!item && d.open) d.close();
  }, [item]);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      {item && (
        <article className="dialog-body">
          <header className="dialog-head">
            <p className="cmd-label" aria-hidden="true">$ cat ./work/{item.slug}.md</p>
            <button type="button" className="dialog-close" onClick={() => ref.current.close()}>
              close <kbd>esc</kbd>
            </button>
          </header>

          <h2 id="dialog-title">{item.name}</h2>
          <p className="dialog-meta">
            <span className={`tag tag-${item.kind.toLowerCase()}`}>{item.kind.toLowerCase()}</span>
            {item.industry && <span>{item.industry}</span>}
            {item.platform && item.platform !== item.kind && <span>{item.platform}</span>}
            {item.meta && <span>{item.meta}</span>}
          </p>

          <div className="dialog-img">
            <img src={item.image} alt={`${item.name} ${item.kind === "Figma" ? "Figma file" : "screenshot"}`} decoding="async" />
          </div>

          {item.title && <p className="dialog-sub">{item.title.split(" — ").pop()}</p>}
          {item.summary && !item.featured && <p className="dialog-summary">{item.summary}</p>}

          {item.featured && (
            <dl className="facts">
              <div><dt>brief</dt><dd>{item.brief}</dd></div>
              <div><dt>built</dt><dd>{item.built}</dd></div>
              <div><dt>result</dt><dd>{item.result}</dd></div>
            </dl>
          )}

          {(item.tags || item.stack) && (
            <ul className="stack-list" aria-label="Stack">
              {(item.tags || item.stack.split(" · ")).map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}

          <div className="dialog-links">
            {item.url && <ExternalLink href={item.url} className="btn btn-amber">{hostOf(item.url)}</ExternalLink>}
            {item.figma && <ExternalLink href={item.figma}>Figma file</ExternalLink>}
            {!item.url && !item.figma && <p className="dialog-note">Not public yet.</p>}
          </div>
        </article>
      )}
    </dialog>
  );
}
