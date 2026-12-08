import { useRef } from "react";
import { delivery, experience, process, profile, services, stack, study } from "../data.js";
import { gsap, MOTION_OK, useGSAP } from "../lib/gsap.js";
import Icon from "./Icon.jsx";
import StackTree from "./StackTree.jsx";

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

// Career as `git log --reverse`: degree first, the current role (HEAD) last.
const stops = [
  study,
  ...experience.flatMap((job) => job.roles.map((r) => ({ ...r, company: job.company, dates: r.dates || job.dates }))).reverse(),
].map((s) => ({ ...s, year: s.dates.match(/\d{4}/)?.[0] ?? "" }));

const clamp01 = (x) => Math.min(1, Math.max(0, x));

// A pinned chapter that travels sideways: scrolling down moves the timeline left, the line fills
// to the middle of the screen, and each commit lights up as the line reaches it.
// With reduced motion it is a plain vertical log.
export function Log() {
  const root = useRef(null);
  const pin = useRef(null);
  const track = useRef(null);
  const fill = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        root.current.classList.add("is-horizontal");
        const rail = track.current;
        const items = gsap.utils.toArray(".tl-stop", rail);
        const line = rail.querySelector(".tl-line");
        let dots = [];
        let lineLeft = 0;
        let lineWidth = 1;
        const measure = () => {
          lineLeft = line.offsetLeft;
          lineWidth = line.offsetWidth || 1;
          dots = items.map((li) => li.offsetLeft + li.querySelector(".tl-dot").offsetLeft + 8);
        };
        // The progress head sits at the middle of the screen, in track coordinates.
        const paint = () => {
          const head = -gsap.getProperty(rail, "x") + innerWidth * 0.5;
          fill.current.style.transform = `scaleX(${clamp01((head - lineLeft) / lineWidth)})`;
          items.forEach((li, k) => li.classList.toggle("is-reached", dots[k] <= head));
        };
        const distance = () => Math.max(0, rail.scrollWidth - document.documentElement.clientWidth);

        gsap.to(rail, {
          x: () => -distance(),
          ease: "none",
          onUpdate: paint,
          scrollTrigger: {
            trigger: pin.current,
            start: "top top",
            end: () => `+=${distance() + 200}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onRefresh: () => {
              measure();
              paint();
            },
          },
        });
        measure();
        paint();

        return () => {
          items.forEach((li) => li.classList.remove("is-reached"));
          root.current?.classList.remove("is-horizontal");
        };
      });
    },
    { scope: root }
  );

  return (
    <section className="section log" id="log" aria-labelledby="log-title" ref={root}>
      <div className="hpin" ref={pin}>
        <div className="wrap">
          <Head cmd="git log --reverse --career" id="log-title" title="Where I've worked and studied" note={experience[0].summary} />
        </div>
        <div className="tl-track" ref={track}>
          <span className="tl-line" aria-hidden="true"><i ref={fill} /></span>
          <ol className="tl-stops">
            {stops.map((s) => (
              <li key={s.title} className={`tl-stop${s.current ? " is-head" : ""}`}>
                <p className="tl-year" aria-hidden="true">{s.year}</p>
                <span className="tl-dot" aria-hidden="true" />
                <div className="tl-card">
                  <p className="tl-date">
                    {s.dates}
                    {s.current && <span className="tl-ref"> (HEAD -&gt; now)</span>}
                  </p>
                  <h3>{s.title}</h3>
                  <p className="tl-org">{s.company}</p>
                  <p className="tl-body">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// Ways of working that aren't tools, printed under the npm tree.
const practices = delivery.filter((d) => !stack.some((g) => g.items.includes(d)));

export function Stack() {
  return (
    <section className="section" id="stack" aria-labelledby="stack-title">
      <div className="wrap">
        <Head cmd="npm ls --depth=1" id="stack-title" title="The tech and tools I use" />
        <StackTree />
        <p className="practices">
          <span className="cmd-label" aria-hidden="true">$ cat practices.txt</span>
          {practices.join(" · ")}
        </p>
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
