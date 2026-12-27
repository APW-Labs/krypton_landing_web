import { useEffect, useState } from "react";
import Phone from "./Phone.jsx";
import { Icon, Logo } from "./icons.jsx";
import { DOWNLOAD_URL, vaults, steps, releases, faqs } from "./content.js";

const Download = ({ className }) => (
  <a className={className} href={DOWNLOAD_URL || "#get"}>
    Download for Android
  </a>
);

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
            href="https://github.com/APW-Labs/krypton"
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
          href="https://github.com/APW-Labs/krypton"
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
