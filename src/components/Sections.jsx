import { delivery, experience, process, profile, services, study, tech } from "../data.js";
import Icon from "./Icon.jsx";
import TechLogos from "./TechLogos.jsx";

const flag = (title) => "--" + title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function Head({ cmd, id, title, note }) {
  return (
    <div className="section-head">
      <p className="cmd-label" aria-hidden="true">$ {cmd}</p>
      <h2 id={id}>{title}</h2>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

// Services as a man page: each one is a flag with its description.
export function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <Head cmd="zain --help" id="services-title" title="What I build" />
        <dl className="man">
          {services.map((s) => (
            <div key={s.title} className="man-row">
              <dt>
                <span className="man-flag">{flag(s.title)}</span>
                <span className="man-title">{s.title}</span>
              </dt>
              <dd>{s.body}</dd>
            </div>
          ))}
        </dl>

        <h3 className="sub-head"><span className="cmd-label" aria-hidden="true">$ zain --workflow</span>How a project runs</h3>
        <ol className="pipeline">
          {process.map((p, i) => (
            <li key={p.title}>
              <span className="pipe-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="pipe-title">{p.title.toLowerCase()}</span>
              <span className="pipe-body">{p.body}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Career as a git log, newest first.
const entries = [
  ...experience.flatMap((job) => job.roles.map((r) => ({ ...r, company: job.company, dates: r.dates || job.dates }))),
  study,
];

export function Log() {
  return (
    <section className="section" id="log" aria-labelledby="log-title">
      <div className="wrap">
        <Head cmd="git log --career" id="log-title" title="Where I've worked" note={experience[0].summary} />
        <ol className="gitlog">
          {entries.map((e) => (
            <li key={e.title} className={e.current ? "is-head" : undefined}>
              <p className="gitlog-line">
                <span className="gitlog-star" aria-hidden="true">*</span>
                <span className="gitlog-date">{e.dates}</span>
                {e.current && <span className="gitlog-ref">(HEAD -&gt; now)</span>}
              </p>
              <h3>{e.title}</h3>
              <p className="gitlog-org">{e.company}</p>
              <p className="gitlog-body">{e.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// The stack, printed as a package.json.
export function Stack() {
  // Arrays print inline and wrap, so the file reads like a real package.json without a mile of lines.
  const list = (items) => (
    <span className="j-list">
      {items.map((t, i) => (
        <span key={t}>
          <span className="j-item"><span className="j-str">"{t}"</span>{i < items.length - 1 ? "," : ""}</span>
          {i < items.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
  return (
    <section className="section" id="stack" aria-labelledby="stack-title">
      <div className="wrap">
        <Head cmd="cat package.json" id="stack-title" title="The tech and tools I use" />
        <div className="stack-grid">
        <figure className="term term-static">
          <figcaption className="term-bar">
            <span className="term-dots" aria-hidden="true"><i /><i /><i /></span>
            <span>package.json</span>
          </figcaption>
          <pre className="term-body json">
            <code>
              {"{\n  "}<span className="j-key">"name"</span>: <span className="j-str">"zain-pasha"</span>,{"\n  "}
              <span className="j-key">"stack"</span>: [{list(tech.map((t) => t.name))}],{"\n  "}
              <span className="j-key">"delivery"</span>: [{list(delivery)}]{"\n}"}
            </code>
          </pre>
        </figure>
        <TechLogos />
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <p className="cmd-label" aria-hidden="true">$ mail {profile.email}</p>
        <h2 id="contact-title">Have a store or site to build or fix?</h2>
        <p className="lede">Send me the brief, the designs or just the URL. I'll reply with next steps and a rough timeline.</p>
        <div className="hero-actions">
          <a className="btn btn-amber" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="btn" href={profile.cv} download>download cv</a>
        </div>
        <ul className="socials">
          {profile.linkedin && (
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)"><Icon name="linkedin" /></a></li>
          )}
          {profile.github && (
            <li><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)"><Icon name="github" /></a></li>
          )}
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>[process exited with code 0] · © {new Date().getFullYear()} {profile.name}</p>
        <p>React · Vite · GSAP</p>
      </div>
    </footer>
  );
}
