import { useEffect, useRef, useState } from "react";
import Phone from "./Phone.jsx";
import { Icon, Logo } from "./icons.jsx";
import { DOWNLOAD_URL, vaults, steps, releases, faqs } from "./content.js";
import trailerUrl from "../assets/krypton_trailer_expressive.mp4";

const Download = ({ className }) => (
  <a className={className} href={DOWNLOAD_URL || "#get"}>
    Download for Android
  </a>
);

function TrailerPlayer({ src }) {
  const playerRef = useRef(null);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    const player = playerRef.current;
    if (!video || !player) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.muted = true;
          setMuted(true);
          video.play().catch(() => setPlaying(false));
        } else {
          video.pause();
        }
      },
      { threshold: 0.55 }
    );

    observer.observe(player);
    return () => observer.disconnect();
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => setPlaying(false));
    else video.pause();
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const toggleFullscreen = () => {
    const player = playerRef.current;
    if (!player) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else player.requestFullscreen?.();
  };

  return (
    <div className="trailer-player" ref={playerRef}>
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        preload="metadata"
        aria-label="Krypton product trailer"
        onClick={togglePlayback}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
      <div className="trailer-glow" aria-hidden="true" />
      <div className="trailer-kicker" aria-hidden="true">
        <span />
        Krypton trailer
      </div>
      {!playing && (
        <button
          type="button"
          className="trailer-center-play"
          onClick={togglePlayback}
          aria-label="Play trailer"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M8 5.5 19 12 8 18.5z" />
          </svg>
        </button>
      )}
      {muted && (
        <button
          type="button"
          className="trailer-unmute"
          onClick={toggleMute}
          aria-label="Turn trailer sound on"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M11 5 6 9H3v6h3l5 4zM16 9l5 6M21 9l-5 6" />
          </svg>
          <span>Tap for sound</span>
        </button>
      )}
      <div className="trailer-controls">
        <div className="trailer-controls-row">
          <button type="button" onClick={togglePlayback} aria-label={playing ? "Pause trailer" : "Play trailer"}>
            {playing ? (
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M8 5v14M16 5v14" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M8 5.5 19 12 8 18.5z" />
              </svg>
            )}
          </button>
          <button type="button" onClick={toggleMute} aria-label={muted ? "Turn trailer sound on" : "Mute trailer"}>
            {muted ? (
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M11 5 6 9H3v6h3l5 4zM16 9l5 6M21 9l-5 6" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M11 5 6 9H3v6h3l5 4zM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14" />
              </svg>
            )}
          </button>
          <button type="button" className="trailer-fullscreen" onClick={toggleFullscreen} aria-label="View trailer fullscreen">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("krypton-theme");
    return savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
  });
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("krypton-theme", theme);
  }, [theme]);

  useEffect(() => {
    const buttons = document.querySelectorAll(".btn, .get");

    const press = (event) => {
      const button = event.currentTarget;
      button.classList.remove("is-pressed");
      void button.offsetWidth;
      button.classList.add("is-pressed");

      const ripple = document.createElement("span");
      ripple.className = "m3-ripple";
      const rect = button.getBoundingClientRect();
      const point = event.clientX
        ? { x: event.clientX - rect.left, y: event.clientY - rect.top }
        : { x: rect.width / 2, y: rect.height / 2 };
      ripple.style.left = `${point.x}px`;
      ripple.style.top = `${point.y}px`;
      button.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
      window.setTimeout(() => button.classList.remove("is-pressed"), 520);
    };

    const keyboardPress = (event) => {
      if (event.key === "Enter" || event.key === " ") press(event);
    };

    buttons.forEach((button) => {
      button.addEventListener("pointerdown", press);
      button.addEventListener("keydown", keyboardPress);
    });

    const elements = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -48px" }
    );

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      buttons.forEach((button) => {
        button.removeEventListener("pointerdown", press);
        button.removeEventListener("keydown", keyboardPress);
      });
    };
  }, []);

  useEffect(() => {
    let frame;
    const sectionIds = ["features", "how", "changelog", "faq"];

    const updateActiveSection = () => {
      frame = undefined;
      const marker = 180;
      let current = "";

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) current = id;
      });

      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top">
          <Logo />
          Krypton
        </a>
        <nav>
          {[
            ["features", "Features"],
            ["how", "How it works"],
            ["changelog", "Changelog"],
            ["faq", "FAQ"],
          ].map(([id, n]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "active" : ""}
              aria-current={activeSection === id ? "page" : undefined}
            >
              {n}
            </a>
          ))}
          <a
            href="https://github.com/apwlabs/krypton"
            target="_blank"
            rel="noreferrer"
            aria-label="View Krypton source code on GitHub (opens in a new tab)"
          >
            Source code
          </a>
        </nav>
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
        >
          <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
        </button>
        <a className="get" href="#get">
          Get the app
        </a>
      </header>
      <main id="top">
        <section className="hero">
          <div className="intro" data-reveal>
            <span className="badge">Private vault for Android</span>
            <h1>
              Your secrets,
              <br />
              <em>locked down.</em>
            </h1>
            <p>
              Krypton keeps passwords, cards, IDs, links and documents encrypted
              on your phone.
            </p>
            <div className="actions">
              <Download className="btn" />
              <a className="btn alt" href="#features">
                See features
              </a>
            </div>
          </div>
          <Phone />
        </section>
        <section className="trailer" aria-labelledby="trailer-title" data-reveal>
          <div className="trailer-copy">
            <span className="badge">Product trailer</span>
            <h2 id="trailer-title">See Krypton in action</h2>
            <p>
              Take a quick look at a simpler, more private way to organize the
              things you need to keep secure.
            </p>
          </div>
          <TrailerPlayer src={trailerUrl} />
          <p id="trailer-description" className="sr-only">
            A trailer showing Krypton, a private encrypted vault for Android.
          </p>
        </section>
        <section id="features" data-reveal>
          <h2>
            Five vaults.
            <br />
            One lock.
          </h2>
          <div className="tiles">
            {vaults.map(([n, t, bg, color, basis, icon]) => (
              <article
                key={n}
                style={{ background: bg, color, flexBasis: basis }}
              >
                <Icon n={icon} s={44} />
                <div>
                  <h3>{n}</h3>
                  <p>{t}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="how" className="how">
          <div data-reveal>
            <h2>How Krypton works</h2>
            <ol className="group">
              {steps.map(([t, p], i) => (
                <li key={t}>
                  <b>{i + 1}</b>
                  <div>
                    <h3>{t}</h3>
                    <p>{p}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="private" data-reveal>
            <Icon n="shield" s={88} />
            <h3>Built to stay private</h3>
            <p>
              Your vault stays encrypted on this phone. An activity log shows
              what happened and when.
            </p>
            <div className="chips">
              {[
                "Fingerprint unlock",
                "Auto-lock",
                "Screenshot blocking",
                "Verified activity log",
              ].map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <small>
              Encryption: master key protected with Argon2id (64 MiB) and the
              phone’s secure hardware
            </small>
          </div>
        </section>
        <section id="changelog" data-reveal>
          <h2>What’s new</h2>
          <div className="group">
            {releases.map(([tag, when, title, list]) => (
              <article key={tag}>
                <div className="when">
                  <span>{tag}</span>
                  <p>{when}</p>
                </div>
                <div>
                  <h3>{title}</h3>
                  <ul>
                    {list.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="faq" className="faq" data-reveal>
          <h2>Questions</h2>
          <div className="group">
            {faqs.map(([q, a]) => (
              <details key={q} name="faq">
                <summary>
                  {q}
                  <span>+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="get" className="cta" data-reveal>
          <h2>Lock it in Krypton.</h2>
          <p>
            {DOWNLOAD_URL
              ? "Get Krypton for your Android phone."
              : "The download link is coming soon."}
          </p>
          <Download className="btn" />
        </section>
      </main>
      <footer>
        Krypton, a private vault for Android ·{" "}
        <a
          href="https://github.com/apwlabs/krypton"
          target="_blank"
          rel="noreferrer"
          aria-label="View Krypton source code on GitHub (opens in a new tab)"
        >
          Source code
        </a>
      </footer>
    </>
  );
}
