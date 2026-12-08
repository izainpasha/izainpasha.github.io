import { useRef } from "react";
import { manifesto, profile, proof } from "../data.js";
import { gsap, MOTION_OK, useGSAP } from "../lib/gsap.js";
import { all, kinds } from "../work.js";

const counts = kinds.filter((k) => k.id !== "all").map((k) => [k.label, all.filter(k.test).length]);
const years = proof.find((p) => /years/i.test(p.label));
const delivered = proof[0];

// One terminal session. Commands type out, then their output prints, like a shell booting.
const session = [
  { cmd: "whoami", out: <>{profile.name} · full-stack developer · {profile.location} · remote worldwide</> },
  { cmd: "cat about.txt", out: manifesto },
  {
    cmd: "ls ./work | wc -l",
    out: (
      <>
        <span className="term-big">{all.length}</span> projects on this page
        <span className="term-dim"> ({counts.map(([k, n]) => `${n} ${k}`).join(" · ")})</span>
      </>
    ),
  },
  {
    cmd: "uptime",
    out: (
      <>
        {years.value}
        {years.suffix} years building commerce · {delivered.value}
        {delivered.suffix} projects shipped since 2021
      </>
    ),
  },
];

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ delay: 0.25 });
        gsap.utils.toArray(".term-step", root.current).forEach((step) => {
          const cmd = step.querySelector(".term-cmd");
          const out = step.querySelector(".term-out");
          const chars = cmd.textContent.length;
          tl.fromTo(step, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 })
            .fromTo(cmd, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: Math.min(0.6, chars * 0.035), ease: `steps(${chars})` })
            .fromTo(out, { autoAlpha: 0, y: 4 }, { autoAlpha: 1, y: 0, duration: 0.2, ease: "power2.out" }, "+=0.1");
        });
        tl.fromTo(".term-prompt", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 });
      });
    },
    { scope: root }
  );

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" ref={root}>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="kicker">
            <span className="status-dot" aria-hidden="true" /> available for new projects
          </p>
          <h1 id="hero-title">I build Shopify stores, apps and websites, from the first brief to launch.</h1>
          <p className="lede">
            Custom Shopify themes and apps, WordPress and Webflow sites, and React and PHP web apps. Every
            store, app, site and Figma design I've worked on is in one place below.
          </p>
          <div className="hero-actions">
            <a className="btn btn-amber" href="#work">browse the work</a>
            <a className="btn" href="#contact">start a project</a>
          </div>
        </div>

        <figure className="term" aria-label="About me, as a terminal session">
          <figcaption className="term-bar">
            <span className="term-dots" aria-hidden="true"><i /><i /><i /></span>
            <span>zsh — zain@karachi — 120×40</span>
          </figcaption>
          <div className="term-body">
            {session.map((s) => (
              <div className="term-step" key={s.cmd}>
                <p className="term-line">
                  <span className="ps1" aria-hidden="true">$</span> <span className="term-cmd">{s.cmd}</span>
                </p>
                <p className="term-out">{s.out}</p>
              </div>
            ))}
            <p className="term-line term-prompt" aria-hidden="true">
              <span className="ps1">$</span> <span className="cursor" />
            </p>
          </div>
        </figure>
      </div>
    </section>
  );
}
