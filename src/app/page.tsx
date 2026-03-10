"use client";

import { useEffect, useMemo, useState } from "react";
import gsap from "gsap";

const markers = [
  { top: "23%", left: "25%" },
  { top: "23%", left: "50%" },
  { top: "23%", left: "75%" },
  { top: "50%", left: "25%" },
  { top: "50%", left: "50%" },
  { top: "50%", left: "75%" },
  { top: "77%", left: "25%" },
  { top: "77%", left: "50%" },
  { top: "77%", left: "75%" },
];

function formatBrusselsTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Brussels",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export default function Home() {
  const [time, setTime] = useState(() => formatBrusselsTime());
  const calendlyUrl = "https://calendly.com/selimelmekki/intro-call";

  const introDelay = useMemo(() => 0.2, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTime(formatBrusselsTime());
    }, 30_000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      ".anim-in",
      { autoAlpha: 0, y: 20 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.08,
        delay: introDelay,
      },
    );
  }, [introDelay]);

  useEffect(() => {
    const cursor = document.querySelector<HTMLElement>(".cross-cursor");
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;

    const move = (event: PointerEvent) => {
      gsap.to(cursor, {
        x: event.clientX - 10,
        y: event.clientY - 10,
        duration: 0.2,
        ease: "power3.out",
      });
    };

    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div className="sutera-shell">
      <div className="cross-cursor" aria-hidden />
      <div className="grid-overlay" aria-hidden />
      {markers.map((marker) => (
        <span
          key={`${marker.top}-${marker.left}`}
          className="grid-marker"
          style={{ top: marker.top, left: marker.left }}
          aria-hidden
        />
      ))}

      <header className="main-header uppercase">
        <div className="header-col">
          <p className="brand anim-in">Delta Labs</p>
        </div>
        <div className="header-col center" />
        <div className="header-col right">
          <p className="time-label anim-in">
            Local Time
            <br />
            BRU <span>{time}</span>
          </p>
        </div>
      </header>

      <main className="hero">
        <p className="anim-in hero-kicker uppercase">
          Boutique Consulting for Quantitative Engineering and AI Systems
        </p>

        <h1 className="anim-in hero-title uppercase">
          The Future
          <br />
          of Tech
          <br />
          Is Here
        </h1>

        <p className="anim-in hero-sub">
          We partner with teams to architect and deliver reliable systems for
          finance, automation, and decision intelligence, from research pipelines
          to production operations.
        </p>

        <div className="anim-in hero-actions uppercase">
          <a
            className="button-solid"
            href={calendlyUrl}
            target="_blank"
            rel="noreferrer"
          >
            Work With Delta Labs
          </a>
        </div>
      </main>

      <footer className="site-footer uppercase">
        <p className="anim-in">Brussels • Europe</p>
        <ul className="anim-in footer-links">
          <li>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={calendlyUrl} target="_blank" rel="noreferrer">
              Calendly
            </a>
          </li>
        </ul>
      </footer>
    </div>
  );
}
