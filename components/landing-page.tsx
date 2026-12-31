"use client";

import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useRef, useState } from "react";
import s from "@/app/landing.module.css";

const values = [
  [
    "Personalized Education",
    "Get clear, practical information tailored to your goals.",
  ],
  [
    "Transparent Scope",
    "Understand what we do, how we can help and what to expect.",
  ],
  ["Clear Communication", "Straightforward answers and updates at every step."],
  ["Professional Support", "Work with a knowledgeable and responsive team."],
  [
    "Accuracy-Focused Review",
    "Look into potential reporting inaccuracies and discuss next steps.",
  ],
  [
    "Realistic Expectations",
    "Guidance based on accurate information and applicable reporting processes.",
  ],
];

const services = [
  [
    "Business Credit Consulting",
    "Understand how company credit profiles work and what information to review.",
    "Start with your company name, address and reported accounts. Which details match your records? Which ones need a closer look?",
  ],
  [
    "Business Credit Report Analysis",
    "Review possible discrepancies and discuss evidence-supported correction options.",
    "Make a list of unfamiliar entries and the dates they appeared. We can help you organize questions about each entry and identify records to check.",
  ],
  [
    "Commercial Financial Consulting",
    "Organize your questions and prepare for important business decisions.",
    "Tell us what you plan to finance, when you need it and which questions you want to ask a lender. We can help you prepare for that conversation.",
  ],
  [
    "Personal Credit Support",
    "Understand personal report accuracy and available dispute options.",
    "Bring questions about unfamiliar accounts, dates or balances. We can walk through what each item means and how to compare it with your records.",
  ],
];

const audiences = [
  [
    "New Entrepreneurs",
    "Understanding the foundations of business credit and reporting.",
  ],
  [
    "Growing Small Businesses",
    "Reviewing company credit information to stay informed.",
  ],
  [
    "Business Owners Preparing for Growth",
    "Organizing questions before financing discussions.",
  ],
  [
    "Personal Credit Clients",
    "A distinct path for personal report education and review.",
  ],
];

const guides = [
  [
    "Resources & FAQs",
    "What should I prepare? Write down your goal, timeline and questions. Can BNCC guarantee results? We do not guarantee score increases, deletions or funding approvals.",
  ],
  [
    "Educational Guides",
    "To review a report, first check the identifying information. Then compare each account with your own records. Note the date and source of anything you want to discuss.",
  ],
  [
    "Tradeline Education",
    "A tradeline is an account entry on a credit report. Look at the account name, reported balance, payment history and last update together when reviewing an entry.",
  ],
];

function HomeLink({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href="/home"
      className={className}
      onNavigate={(event) => {
        event.preventDefault();
        if (window.location.hash) {
          window.history.replaceState(
            null,
            "",
            "/home" + window.location.search,
          );
        }
        document.getElementById("home")?.focus({ preventScroll: true });
        window.scrollTo({ top: 0 });
      }}
    >
      {children}
    </Link>
  );
}

function Logo() {
  return (
    <HomeLink className={s.logo}>
      <Image
        src="/landing/logo.webp"
        width={480}
        height={320}
        alt="BNCC Consulting home"
      />
    </HomeLink>
  );
}

function Inquiry() {
  const [status, setStatus] = useState("");
  return (
    <form
      method="dialog"
      className={s.form}
      onChange={() => setStatus("")}
      onSubmit={async (event) => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const draft = Array.from(
          fields,
          ([key, value]) => key + ": " + value,
        ).join("\n");
        try {
          await navigator.clipboard.writeText(draft);
          setStatus("Draft copied. No inquiry was sent.");
        } catch {
          setStatus(
            "Clipboard unavailable. Select and copy your answers manually.",
          );
        }
      }}
    >
      <p>
        Online inquiries are closed. Prepare a draft here and copy it for your
        records. This form sends nothing to BNCC.
      </p>
      <label>
        Name *<input name="Name" autoComplete="name" required />
      </label>
      <label>
        Email Address *
        <input name="Email" type="email" autoComplete="email" required />
      </label>
      <label>
        Business Name (optional)
        <input name="Business" autoComplete="organization" />
      </label>
      <label>
        State *<input name="State" autoComplete="address-level1" required />
      </label>
      <label>
        Inquiry Type *
        <select name="Inquiry" required defaultValue="">
          <option value="" disabled>
            Select a service
          </option>
          {services.map(([title]) => (
            <option key={title}>{title}</option>
          ))}
          <option>Other</option>
        </select>
      </label>
      <label>
        Message *
        <textarea
          name="Message"
          rows={6}
          required
          aria-describedby="privacy-note"
        />
      </label>
      <small id="privacy-note">
        Please do not include Social Security numbers, EINs, account numbers,
        credit reports or financial documents.
      </small>
      <button className={s.cta}>Copy inquiry draft ›</button>
      <span role="status">{status}</span>
    </form>
  );
}

export function LandingPage() {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [info, setInfo] = useState<string[]>([]);
  function show(item: string[]) {
    setInfo(item);
    dialog.current?.showModal();
  }
  const request = (
    <a className={s.cta} href="#consultations">
      Request a consultation ›
    </a>
  );

  return (
    <div className={s.page} id="home" tabIndex={-1}>
      <div className={s.wrap}>
        <div className={s.hero}>
          <svg
            width="0"
            height="0"
            aria-hidden="true"
            style={{ position: "absolute" }}
          >
            <clipPath id="hero-outline" clipPathUnits="objectBoundingBox">
              <path d="M0 .2 Q0 .125 .04 .125 H.13 C.19 .125 .165 0 .225 0 H.76 C.83 0 .785 .125 .845 .125 H.96 Q1 .125 1 .2 V.925 Q1 1 .96 1 H.04 Q0 1 0 .925Z" />
            </clipPath>
          </svg>
          <header
            className={s.header}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
            }}
          >
            <Logo />
            <button
              className={s.menu}
              aria-expanded={open}
              aria-controls="navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? "Close ×" : "Menu ☰"}
            </button>
            <nav
              id="navigation"
              aria-label="Main"
              data-open={open}
              onClick={() => setOpen(false)}
            >
              <HomeLink>Home</HomeLink>
              <a href="#services">Business Services</a>
              <a href="#personal">Personal Credit</a>
              <a href="#about">About</a>
              <a href="#resources">Resources</a>
              <a href="#consultations">Contact</a>
            </nav>
            {request}
          </header>
          <div className={s.intro}>
            <div>
              <strong>BNCC INC</strong>
              <b>Empower. Educate. Elevate.</b>
              <h1>
                Know Where Your
                <br />
                <em>Business</em> Stands.
              </h1>
              <p>
                Understand your business credit, review reporting concerns and
                make informed decisions about your financial future.
              </p>
              <a className={s.cta} href="#services">
                Get started
              </a>
            </div>
            <Image
              className={s.team}
              src="/landing/team.webp"
              width={736}
              height={736}
              alt="Consultants reviewing business reports together"
              preload
            />
          </div>
        </div>
        <div className={s.features}>
          {[
            "Business Credit Education",
            "Report Accuracy Review",
            "Financial Readiness",
            "Personalized Guidance",
          ].map((label, i) => (
            <div key={label}>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path
                  d={
                    [
                      "M12 2 22 12 12 22 2 12Z",
                      "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l7 7",
                      "M2 22h20M5 18v-5h3v5zM11 18V9h3v9zM17 18V3h3v15z",
                      "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 22v-3q0-5 9-5t9 5v3",
                    ][i]
                  }
                />
              </svg>
              <strong>{label}</strong>
            </div>
          ))}
        </div>
        <main>
          <section id="about" className={s.about}>
            <div>
              <small>About BNCC</small>
              <h2>
                Built on Education.
                <br />
                Guided by Integrity.
              </h2>
              <Image
                src="/landing/consultant.webp"
                width={687}
                height={491}
                alt="BNCC consultant holding a tablet"
              />
            </div>
            <div className={s.values}>
              {values.map(([title, copy]) => (
                <article key={title}>
                  <strong>{title}</strong>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </section>
          <section className={s.audience}>
            <small>Who we work with</small>
            <h2>Support for Every Stage of Business</h2>
            <div>
              {audiences.map(([title, copy], i) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <button
                    className={s.cta}
                    aria-label={"Learn more about " + title}
                    onClick={() => show(services[i])}
                  >
                    Learn more ›
                  </button>
                </article>
              ))}
            </div>
          </section>
          <section id="services" className={s.services}>
            <div>
              <small>What we do</small>
              <h2>
                Credit Clarity for <br />
                Your Next Move
              </h2>
              <button className={s.cta} onClick={() => show(guides[2])}>
                ⊞ Explore Tradeline Education ›
              </button>
            </div>
            <div>
              {services.map((item, i) => (
                <button
                  key={item[0]}
                  id={i === 3 ? "personal" : undefined}
                  onClick={() => show(item)}
                >
                  <strong>{item[0]}</strong>
                  <span>{item[1]}</span>
                  <small>Learn more ›</small>
                </button>
              ))}
            </div>
          </section>
          <aside className={s.banner}>
            <Logo />
            <div>
              <h3>Your Next Step Starts with Clarity.</h3>
              <p>
                Tell us what you’re working toward. We’ll help you understand
                which support may be appropriate.
              </p>
            </div>
            <a className={s.cta} href="#consultations">
              Let’s talk ›
            </a>
          </aside>
          <section id="consultations" className={s.contact}>
            <small>Get in touch</small>
            <h2>Request a Consultation</h2>
            <div>
              <Inquiry />
              <aside>
                <h3>Contact BNCC INC</h3>
                <p>
                  ⌖ &nbsp;North Miami Beach, Florida
                  <br />
                  United States — service availability depends on state and
                  service eligibility.
                </p>
                <Image
                  src="/landing/timeline.webp"
                  width={480}
                  height={270}
                  alt=""
                />
              </aside>
            </div>
          </section>
        </main>
        <footer className={s.footer}>
          <div>
            <Logo />
            <p>
              A credit education and financial consulting company helping
              businesses and individuals understand their credit, review
              reporting concerns and make informed decisions.
            </p>
          </div>
          <div>
            <strong>Company</strong>
            <HomeLink>Home</HomeLink>
            <a href="#about">About</a>
            <a href="#consultations">Contact</a>
          </div>
          <div>
            <strong>Services</strong>
            {services.map((item) => (
              <button key={item[0]} onClick={() => show(item)}>
                {item[0]}
              </button>
            ))}
          </div>
          <div id="resources">
            <strong>Resources</strong>
            {guides.map((item) => (
              <button key={item[0]} onClick={() => show(item)}>
                {item[0]}
              </button>
            ))}
          </div>
          <div>
            <b>
              Build Your Credit. Navigate Your Future. Celebrate Your Success.
            </b>
            {request}
          </div>
          <nav aria-label="Footer">
            <a href="#privacy-note">Privacy reminder</a>
            <a href="#consultations">Contact</a>
            <HomeLink>Back to top ↑</HomeLink>
          </nav>
        </footer>
        <dialog
          ref={dialog}
          aria-labelledby="detail-title"
          className={s.dialog}
        >
          <button onClick={() => dialog.current?.close()} aria-label="Close">
            ×
          </button>
          <h3 id="detail-title">{info[0]}</h3>
          {info.slice(1).map((copy) => (
            <p key={copy}>{copy}</p>
          ))}
          <a
            className={s.cta}
            href="#consultations"
            onClick={() => dialog.current?.close()}
          >
            Prepare an inquiry ›
          </a>
        </dialog>
      </div>
    </div>
  );
}
