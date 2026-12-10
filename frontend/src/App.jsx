import { useEffect, useRef, useState } from "react";
import "./App.css";
import portraitOne from "./assets/seyi-ariyo-ShX35xx2FhA-unsplash.jpg";
import portraitTwo from "./assets/seyi-ariyo-mRnpCiQfWPY-unsplash.jpg";
import portraitThree from "./assets/seyi-ariyo-ovo6J5KJbg0-unsplash.jpg";
import fineLineImage from "./assets/download (3).jpg";
import blackworkImage from "./assets/download (2).jpg";
import botanicalImage from "./assets/Floral Tattoo.jpg";
import customWorkImage from "./assets/seyi-ariyo-ovo6J5KJbg0-unsplash.jpg";
import studioLogo from "./assets/M Tatoo Access Emblem.webp";

const heroSlides = [
  {
    src: portraitOne,
    alt: "Tattooed man photographed in profile",
  },
  {
    src: portraitTwo,
    alt: "Tattooed man extending his arm",
  },
  {
    src: portraitThree,
    alt: "Tattooed man in a three-quarter profile",
  },
];

const navigation = [
  { label: "Tattoo ideas", href: "/styles" },
  { label: "The artist", href: "/artist" },
  { label: "Process", href: "/process" },
];

const tickerPhrases = [
  "CUSTOM TATTOOS",
  "MADE PERSONAL",
  "DRAWN WITH CARE",
  "WORN FOR LIFE",
];

const currentYear = new Date().getFullYear();

const styles = [
  { name: "Fine line", image: fineLineImage },
  { name: "Blackwork", image: blackworkImage },
  { name: "Botanical", image: botanicalImage },
  { name: "Custom work", image: customWorkImage },
];

const tattooIdeaNames = [
  "Spartan Helmet",
  "Dragon and Roses",
  "African Queen",
  "Comedy and Tragedy",
  "Ornate Sword",
  "Calvary Cross",
  "Floral Eye",
  "Songbird",
  "Exodus 14",
  "Doves of Peace",
  "Cubist Gentleman",
  "Smiling Gentleman",
  "Double Face Mask",
  "Guide Me",
  "Botanical Leaves",
  "Moonlit Woman",
  "Dove in Flight",
  "Classic Rose",
  "Dove and Rose",
  "Peaceful Dove",
  "Christ Is My Savior",
  "Butterfly Trail",
  "Christ with Cross",
  "Crown of Thorns",
  "Christ in Prayer",
  "Jesus Portrait",
  "Cherub Column",
  "Christ the Redeemer",
  "Wolf Under Moon",
  "Eagle in Flight",
  "Prayerful Hands",
  "Rose Stem",
  "Virgin Mary",
  "Christ with Rosary",
  "Sacred Heart Cross",
  "Compass Rose",
  "Nautical Compass",
  "Compass Arrow",
  "Compass and Anchor",
  "Eagle Head",
  "Weeping Madonna",
  "Smoking Portrait",
  "Rose Veil",
  "Feathered Queen",
  "Bearded God",
  "Eagle Feather",
  "Holding Hands",
  "Cross and Christ",
  "Jesus Script Cross",
  "Strength Cross",
  "Strength and Cross",
  "Blessed Cross",
  "Spartan Helmet",
  "Hope and Wings",
];

const tattooIdeaImages = Object.entries(
  import.meta.glob("./assets/tattoo-ideas/*.jpg", {
    eager: true,
    import: "default",
    query: "?url",
  }),
)
  .sort(([first], [second]) =>
    first.localeCompare(second, undefined, { numeric: true }),
  )
  .map(([, image], index) => ({ image, name: tattooIdeaNames[index] }));

const processSteps = [
  {
    title: "Consultation",
    description: "Share your idea, references, placement, and any questions.",
  },
  {
    title: "Design",
    description: "Your concept is shaped into a custom design made for you.",
  },
  {
    title: "Session",
    description:
      "We review the design together before your tattoo session begins.",
  },
  {
    title: "Aftercare",
    description: "Leave with clear guidance to help your new tattoo heal well.",
  },
];

function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 3500);

    return () => window.clearInterval(interval);
  }, []);

  function showPrevious() {
    setActiveSlide((current) =>
      current === 0 ? heroSlides.length - 1 : current - 1,
    );
  }

  function showNext() {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  }

  return (
    <div className="hero-slider" aria-label="Featured tattoo artwork">
      <div className="hero-slides">
        {heroSlides.map((slide, index) => (
          <figure
            className={`hero-slide${index === activeSlide ? " is-active" : ""}`}
            key={slide.src}
            aria-hidden={index !== activeSlide}
          >
            <img src={slide.src} alt={slide.alt} />
          </figure>
        ))}
      </div>

      <div className="slider-controls">
        <button
          className="slider-arrow"
          type="button"
          aria-label="Previous image"
          onClick={showPrevious}
        >
          ←
        </button>
        <div className="slider-dots" role="group" aria-label="Choose slide">
          {heroSlides.map((slide, index) => (
            <button
              className={index === activeSlide ? "is-active" : ""}
              type="button"
              aria-label={`Show image ${index + 1}`}
              aria-current={index === activeSlide ? "true" : undefined}
              key={slide.src}
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </div>
        <button
          className="slider-arrow"
          type="button"
          aria-label="Next image"
          onClick={showNext}
        >
          →
        </button>
      </div>
    </div>
  );
}

function App() {
  const route = window.location.pathname.replace(/\/+$/, "") || "/";
  const page =
    route === "/styles" ||
    route === "/artist" ||
    route === "/process" ||
    route === "/booking"
      ? route.slice(1)
      : "home";
  const isHome = page === "home";
  const bookingHref = page === "booking" ? "#book" : "/booking";
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() =>
    localStorage.getItem("moise-theme") === "dark" ? "dark" : "light",
  );
  const [requestReady, setRequestReady] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [selectedIdea, setSelectedIdea] = useState(null);
  const lightboxRef = useRef(null);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!selectedIdea || !dialog) return;

    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [selectedIdea]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("moise-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      .setAttribute("content", theme === "light" ? "#e8eee0" : "#020d08");
  }, [theme]);

  useEffect(() => {
    const titles = {
      home: "M Tatoo Access",
      styles: "Tattoo Ideas | M Tatoo Access",
      artist: "The Artist | M Tatoo Access",
      process: "Our Process | M Tatoo Access",
      booking: "Book a Consultation | M Tatoo Access",
    };
    document.title = titles[page];
  }, [page]);

  function closeMenu() {
    setMenuOpen(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError("");

    try {
      const formData = new FormData(event.currentTarget);
      const booking = Object.fromEntries(formData.entries());
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(booking),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send your request.");
      }

      setFirstName(booking.name.trim().split(/\s+/)[0]);
      setRequestReady(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to send your request. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="page-wrap" id="top">
        <header className="site-header">
          <a className="brand" href="/" aria-label="M Tatoo Access home">
            <img
              className="brand-mark"
              src={studioLogo}
              alt=""
              aria-hidden="true"
            />
            <span className="brand-type">
              <span className="brand-name">M Tatoo</span>
              <span className="brand-subtitle">Access</span>
            </span>
          </a>

          <button
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
            type="button"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>

          <nav
            className={`primary-nav${menuOpen ? " is-open" : ""}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a href="/login" onClick={closeMenu}>
              Sign in
            </a>
            <a
              className="mobile-booking"
              href={bookingHref}
              onClick={closeMenu}
            >
              Book a consultation <span aria-hidden="true">↗</span>
            </a>
            <a className="mobile-admin" href="/login" onClick={closeMenu}>
              Admin
            </a>
          </nav>

          <div className="header-actions">
            <a className="booking-link" href={bookingHref}>
              Book a consultation <span aria-hidden="true">↗</span>
            </a>
            <button
              className="theme-toggle"
              type="button"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              aria-pressed={theme === "light"}
              onClick={() =>
                setTheme((currentTheme) =>
                  currentTheme === "dark" ? "light" : "dark",
                )
              }
            >
              <svg
                className="theme-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                {theme === "dark" ? (
                  <>
                    <circle cx="12" cy="12" r="3.5" />
                    <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                  </>
                ) : (
                  <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
                )}
              </svg>
              <span className="theme-label">
                {theme === "dark" ? "Light mode" : "Dark mode"}
              </span>
            </button>
          </div>
        </header>

        <div
          className="brand-ticker"
          role="img"
          aria-label="Custom tattoos, made personal, drawn with care, worn for life"
        >
          <div className="brand-ticker-track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <div className="brand-ticker-group" key={copy}>
                {tickerPhrases.map((phrase) => (
                  <span className="brand-ticker-item" key={phrase}>
                    {phrase}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <main>
          {isHome && (
            <section className="hero" aria-labelledby="hero-title">
              <div className="hero-copy">
                <p className="eyebrow">M TATOO ACCESS · MADE PERSONAL</p>
                <h1 id="hero-title">
                  Drawn with care.
                  <span>Worn for life.</span>
                </h1>
                <p className="hero-description">
                  Thoughtful custom tattoos, designed around you.
                </p>
                <a className="button-link" href={bookingHref}>
                  Book a consultation <span aria-hidden="true">↗</span>
                </a>
              </div>
              <HeroSlider />
            </section>
          )}
          {!isHome && page !== "styles" && (
            <section className="interior-hero">
              <p className="eyebrow">M TATOO ACCESS · MADE PERSONAL</p>
              <h1>
                {page === "styles"
                  ? "Find your style."
                  : page === "artist"
                    ? "The artist."
                    : page === "booking"
                      ? "Let’s create your next tattoo."
                      : "A thoughtful process."}
              </h1>
              <p>
                {page === "styles"
                  ? "Explore the approaches and details that can make your tattoo yours."
                  : page === "artist"
                    ? "Personal, considered tattooing starts with listening to your story."
                    : page === "booking"
                      ? "Tell us what you’re imagining. We’ll take it from there, together."
                      : "From your first idea to aftercare, every step is designed around you."}
              </p>
              <a className="button-link" href={bookingHref}>
                Book a consultation <span aria-hidden="true">↗</span>
              </a>
            </section>
          )}
        </main>
      </div>

      {isHome ? (
        <>
          <section className="studio-values" aria-labelledby="studio-values-title">
            <div className="wrap studio-values-layout">
              <div className="studio-values-intro">
                <p className="eyebrow">A PERSONAL APPROACH</p>
                <h2 id="studio-values-title">Made to mean something.</h2>
              </div>
              <div className="studio-values-list">
                <article>
                  <span aria-hidden="true">01</span>
                  <div>
                    <h3>Your idea, first</h3>
                    <p>Every piece starts with your story and what matters to you.</p>
                  </div>
                </article>
                <article>
                  <span aria-hidden="true">02</span>
                  <div>
                    <h3>Designed for you</h3>
                    <p>Thoughtful custom work, made to feel at home on you.</p>
                  </div>
                </article>
                <article>
                  <span aria-hidden="true">03</span>
                  <div>
                    <h3>Care at every step</h3>
                    <p>Clear guidance from the first conversation through aftercare.</p>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section className="content-section" id="work">
            <div className="wrap">
              <div className="section-intro">
                <h2>Made personal.</h2>
                <p>A few styles to start your idea.</p>
              </div>
              <div className="style-gallery">
                {styles.map((style) => (
                  <article className="style-card" key={style.name}>
                    <div className="style-photo">
                      <img
                        src={style.image}
                        alt={`${style.name} tattoo style example`}
                      />
                    </div>
                    <h3>{style.name}</h3>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="artist-section" id="artist">
            <div className="wrap artist-layout">
              <div className="artist-monogram" aria-hidden="true">
                M
              </div>
              <div>
                <p className="eyebrow">THE ARTIST</p>
                <h2>One of a kind.</h2>
              </div>
              <p className="artist-copy">
                Custom tattoos by M Tatoo Access, made with care and intention.
              </p>
            </div>
          </section>

          <section
            className="home-booking-promo"
            aria-labelledby="home-booking-title"
          >
            <div className="wrap">
              <div className="booking-promo-card">
                <h2 id="home-booking-title">Start with your idea.</h2>
                <p>Let’s talk through what you have in mind.</p>
                <a className="promo-booking" href="/booking">
                  Book a consultation <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </section>

        </>
      ) : page === "styles" ? (
        <section className="content-section interior-content">
          <div className="wrap">
            <div className="tattoo-ideas-heading">
              <h1>Tattoo ideas</h1>
              <p>Browse inspiration for your own custom design.</p>
            </div>
            <div className="tattoo-idea-grid">
              {tattooIdeaImages.map(({ image, name }, index) => (
                <figure className="tattoo-idea-card" key={image}>
                  <button
                    className="tattoo-idea-photo"
                    type="button"
                    aria-label={`View full-size image: ${name} tattoo design`}
                    onClick={() => setSelectedIdea({ image, name })}
                  >
                    <img
                      src={image}
                      alt={`${name} tattoo design`}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                  <figcaption>
                    Idea {String(index + 1).padStart(2, "0")} · {name}
                  </figcaption>
                </figure>
              ))}
            </div>
            <a className="button-link interior-cta" href="/booking">
              Talk through your idea <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      ) : page === "artist" ? (
        <section className="artist-section interior-content">
          <div className="wrap artist-page-layout">
            <div className="artist-monogram" aria-hidden="true">
              M
            </div>
            <div>
              <p className="eyebrow">THE ARTIST</p>
              <h2>One of a kind.</h2>
              <p className="artist-copy">
                M Tatoo Access is built around thoughtful custom work. Every
                consultation is a chance to understand your idea, your story,
                and what will make the finished tattoo feel like yours.
              </p>
              <p className="artist-copy">
                From the first conversation through the final details, the focus
                stays on care, intention, and a design made for you.
              </p>
              <a className="button-link interior-cta" href="/booking">
                Start a conversation <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      ) : page === "booking" ? (
        <section className="booking-section booking-page" id="book">
          <div className="wrap booking-grid">
            <div className="booking-copy">
              <p className="eyebrow">BOOK YOUR CONSULTATION</p>
              <h2>Tell us what you have in mind.</h2>
              <p>
                Share a few details about your idea and we’ll be in touch using
                the email address you provide.
              </p>
              <ol className="booking-guide-list">
                <li>
                  <span>01</span>
                  <p>Your idea, style, or inspiration</p>
                </li>
                <li>
                  <span>02</span>
                  <p>Where you’d like your tattoo</p>
                </li>
                <li>
                  <span>03</span>
                  <p>Any details you want us to know</p>
                </li>
              </ol>
            </div>

            {requestReady ? (
              <div className="form-success" role="status">
                <h3>Thank you, {firstName}.</h3>
                <p>
                  Your consultation request has been received. We’ll be in
                  touch using the email address you provided.
                </p>
                <button
                  className="text-button"
                  type="button"
                  onClick={() => setRequestReady(false)}
                >
                  Back to the form
                </button>
              </div>
            ) : (
              <form className="booking-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label>
                    Your name
                    <input name="name" autoComplete="name" required />
                  </label>
                  <label>
                    Email address
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                    />
                  </label>
                </div>
                <div className="form-row">
                  <label>
                    Style
                    <select name="style" defaultValue="">
                      <option value="" disabled>
                        Select a style
                      </option>
                      <option>Fine line</option>
                      <option>Blackwork</option>
                      <option>Botanical</option>
                      <option>Custom work</option>
                      <option>Not sure yet</option>
                    </select>
                  </label>
                  <label>
                    Placement
                    <input name="placement" placeholder="e.g. forearm" />
                  </label>
                </div>
                <label>
                  Tell us about your idea
                  <textarea
                    name="idea"
                    placeholder="The idea, size, references, or anything else you’d like us to know…"
                    required
                  />
                </label>
                <button
                  className="button-link form-submit"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? "Sending request…" : "Request a consultation"}
                  {!submitting && <span aria-hidden="true">↗</span>}
                </button>
                {submitError && (
                  <p className="form-error" role="alert">
                    {submitError}
                  </p>
                )}
                <p className="form-disclaimer">
                  Your details are sent to the studio for follow-up.
                </p>
              </form>
            )}
          </div>
        </section>
      ) : (
        <section className="content-section process-section interior-content">
          <div className="wrap">
            <h2>Simple from start to finish.</h2>
            <p className="interior-description">
              We’ll guide you through each stage, so you know what to expect and
              have space to ask questions along the way.
            </p>
            <ol className="process-list">
              {processSteps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
            <a className="button-link interior-cta" href="/booking">
              Book a consultation <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      )}

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-main">
            <div className="footer-about">
              <a className="footer-brand" href="/" aria-label="M Tatoo Access home">
                <img src={studioLogo} alt="" aria-hidden="true" />
                <span>M Tatoo Access</span>
              </a>
              <p>Thoughtful custom tattoos, designed around you.</p>
            </div>

            <nav className="footer-links" aria-label="Explore">
              <h2>Explore</h2>
              {navigation.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>

          </div>

          <div className="footer-bottom">
            <span>© {currentYear} M Tatoo Access</span>
            <span>Custom tattoos, made personal.</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
      <dialog
        className="tattoo-lightbox"
        ref={lightboxRef}
        aria-label={selectedIdea?.name || "Full-size tattoo idea"}
        onClose={() => setSelectedIdea(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            lightboxRef.current?.close();
          }
        }}
      >
        {selectedIdea && (
          <>
            <button
              className="tattoo-lightbox-close"
              type="button"
              aria-label="Close full-size image"
              onClick={() => lightboxRef.current?.close()}
            >
              &times;
            </button>
            <img
              className="tattoo-lightbox-image"
              src={selectedIdea.image}
              alt={`${selectedIdea.name} tattoo design`}
            />
            <p>{selectedIdea.name}</p>
          </>
        )}
      </dialog>
    </>
  );
}

export default App;
