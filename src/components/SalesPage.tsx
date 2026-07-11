export function SalesPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* ══════════ ANNOUNCEMENT BAR ══════════ */}
      <div className="announcement" role="region" aria-label="Announcement">
        <div className="container announcement__inner">
          <p className="announcement__text">
            <span className="announcement__dot" aria-hidden="true" />
            Enrollment closes soon — the price goes up when the next cohort
            opens.
          </p>
          <a
            href="https://selar.com"
            target="_blank"
            rel="noopener noreferrer"
            className="announcement__cta"
          >
            Secure Your Spot →
          </a>
        </div>
      </div>

      {/* ══════════ STICKY NAVIGATION ══════════ */}
      <header className="nav" id="nav" role="banner">
        <div className="container nav__inner">
          <a href="#top" className="nav__logo" aria-label="Home">
            <span className="nav__logo-mark" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>
            </span>
            <span>AI Web Design</span>
          </a>
          <nav className="nav__links" aria-label="Primary">
            <a href="#problem">Why</a>
            <a href="#inside">What&apos;s Inside</a>
            <a href="#creator">About</a>
            <a href="#results">Results</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a href="https://selar.com" target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--sm nav__cta">
            Enroll Now
          </a>
        </div>
      </header>

      <main id="top">
        {/* ══════════ HERO ══════════ */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__bg" aria-hidden="true" />
          <div className="container hero__inner">
            <p className="eyebrow">For students, freelancers &amp; entrepreneurs ready to earn online</p>

            <h1 id="hero-title" className="hero__title">
              How to Build Premium Websites With AI and Start Getting Paid in 30
              Days —{" "}
              <span className="gradient-text">
                Even If You&apos;ve Never Written a Single Line of Code
              </span>
            </h1>

            <p className="hero__sub">
              A practical, 8-lesson AI Web Design Masterclass that takes you
              from absolute beginner to landing paying clients — with templates,
              a private community, and mentorship included.
            </p>

            <div className="hero__mockup-wrap">
              <img
                src="/assets/course-mockup.png"
                alt="AI Web Design Masterclass dashboard"
                width={860}
                height={520}
                className="hero__mockup"
              />
            </div>

            <div className="hero__badges" role="list">
              <div className="badge" role="listitem">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                <span>50+ students trained</span>
              </div>
              <div className="badge" role="listitem">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                <span>Beginner-friendly</span>
              </div>
              <div className="badge" role="listitem">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>
                <span></span>
              </div>
            </div>

            <a href="https://selar.com" target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--lg hero__cta" id="hero-cta">
              Enroll Now 
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </a>

            <p className="hero__trust">
              🔒 Secure checkout on Selar · ☀️Instant access  
            </p>
          </div>
        </section>

        {/* ══════════ PROBLEM ══════════ */}
        <section className="section section--problem" id="problem" aria-labelledby="problem-title">
          <div className="container container--narrow">
            <p className="eyebrow eyebrow--center">The real reason you&apos;re still stuck</p>
            <h2 id="problem-title" className="section__title">Sound Familiar?</h2>
            <p className="section__lead">
              You want to build websites that clients actually pay for. But every
              time you sit down to try, something gets in the way.
            </p>

            <ul className="pain-list" role="list">
              {PAIN_POINTS.map((p, i) => (
                <li key={i}>
                  <span className="pain-list__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <p className="section__closing">
              If any of this sounds like you — keep reading. This masterclass
              was built exactly for you.
            </p>
          </div>
        </section>

        {/* ══════════ AGITATION ══════════ */}
        <section className="section section--agitation" aria-labelledby="agitation-title">
          <div className="container container--narrow">
            <h2 id="agitation-title" className="section__title">
              Every Month You Wait Is Another Month of Income You Leave on the
              Table
            </h2>
            <p className="section__lead">
              While you&apos;re still &ldquo;thinking about it,&rdquo; someone
              with half your talent is already closing clients — because they
              learned the modern, AI-powered way to build websites. The economy
              isn&apos;t waiting. Clients aren&apos;t waiting. The only thing
              standing between you and a skill that pays you every single month
              is one decision.
            </p>
            <p className="section__transition">But there&apos;s a better way.</p>
          </div>
        </section>

        {/* ══════════ INTRO ══════════ */}
        <section className="section section--intro" id="intro" aria-labelledby="intro-title">
          <div className="container intro__grid">
            <div className="intro__visual">
              <div className="intro__glow" />
              <img
                src="/assets/course-mockup.png"
                alt="AI Web Design Masterclass platform"
                width={800}
                height={600}
                loading="lazy"
              />
              <div className="intro__float intro__float--1">
                <span className="intro__float-dot" /> Lesson 04 · Live
              </div>
              <div className="intro__float intro__float--2">
                <strong>+₦120k</strong>
                <span>first client landed</span>
              </div>
            </div>
            <div className="intro__copy">
              <p className="eyebrow">The masterclass</p>
              <h2 id="intro-title" className="section__title section__title--left">
                Introducing the AI Web Design Masterclass
              </h2>
              <p className="section__lead section__lead--left">
                A complete, beginner-friendly system that teaches you how to use
                AI tools to design, build, and sell premium websites — without
                writing a single line of code.
              </p>
              <p>
                Inside, you&apos;ll go from complete beginner to confident web
                designer in 8 focused lessons. You&apos;ll build real projects,
                launch a portfolio, and learn the exact process to land your
                first paying client — plus how to scale with paid ads.
              </p>
              <a href="https://selar.com" target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--lg">
                Start Building Today
              </a>
            </div>
          </div>
        </section>

        {/* ══════════ WHAT'S INSIDE ══════════ */}
        <section className="section section--inside" id="inside" aria-labelledby="inside-title">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow eyebrow--center">The 8-lesson curriculum</p>
              <h2 id="inside-title" className="section__title">Here&apos;s Exactly What You Get</h2>
              <p className="section__lead">
                Eight practical, client-focused lessons. Each one ends with
                something you can show, sell, or ship.
              </p>
            </div>

            <div className="lesson-grid" role="list">
              {LESSONS.map((l, i) => (
                <article className="lesson" role="listitem" key={i}>
                  <span className="lesson__num">{String(i + 1).padStart(2, "0")}</span>
                  <div className="lesson__icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: l.icon }} />
                  <h3 className="lesson__title">{l.title}</h3>
                  <p className="lesson__body">{l.body}</p>
                  <span className="lesson__value">Value: {l.value}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ CREATOR ══════════ */}
        <section className="section section--creator" id="creator" aria-labelledby="creator-title">
          <div className="container creator__grid">
            <div className="creator__photo-wrap">
              <div className="creator__photo-glow" aria-hidden="true" />
              <img
                src="/coach.JPG"
                alt="Muraina Olamide Sherif"
                className="creator__photo"
                width={600}
                height={720}
                loading="lazy"
              />
            </div>
            <div className="creator__copy">
              <p className="eyebrow">Meet your instructor</p>
              <h2 id="creator-title" className="section__title section__title--left">
                Hi, I&apos;m Muraina Olamide Sherif.
              </h2>
              <p className="section__lead section__lead--left">
                I help complete beginners turn AI tools into a profitable web
                design business — without touching a single line of code.
              </p>
              <p>
                Over the last few years, I&apos;ve used AI to design and ship
                premium websites for clients across Nigeria and beyond — and
                I&apos;ve trained hundreds of students to do the same. This
                masterclass is the exact playbook I wish I had when I started: no
                fluff, no theory, just the practical steps that actually get you
                paid.
              </p>
              <p>
                Whether you&apos;re a student looking for your first online
                income, a 9-to-5er building something on the side, or a
                freelancer ready to raise your rates — this is the shortcut.
              </p>
              <div className="stats" role="list">
                <div className="stat" role="listitem">
                  <strong>50+</strong>
                  <span>Students trained</span>
                </div>
                <div className="stat" role="listitem">
                  <strong>₦5M+</strong>
                  <span>Student income generated</span>
                </div>
                <div className="stat" role="listitem">
                  <strong>8</strong>
                  <span>Practical lessons</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════ TESTIMONIALS ══════════ */}
        <section className="section section--results" id="results" aria-labelledby="results-title">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow eyebrow--center">Real student results</p>
              <h2 id="results-title" className="section__title">
                Real Results From Real Students
              </h2>
              <p className="section__lead">
                These are beginners who started exactly where you are right now.
              </p>
            </div>

            <div className="testimonial-grid" role="list">
              {TESTIMONIALS.map((t, i) => (
                <article className="testimonial" role="listitem" key={i}>
                  <div className="testimonial__stars" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, si) => (
                      <svg key={si} width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                    ))}
                  </div>
                  <p className="testimonial__quote">&ldquo;{t.quote}&rdquo;</p>
                  <div className="testimonial__author">
                    <div className="testimonial__avatar" aria-hidden="true">{t.initials}</div>
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ PROOF CAROUSEL ══════════ */}
        <section className="section section--proof" aria-labelledby="proof-title">
          <div className="container container--narrow">
            <div className="section__head">
              <p className="eyebrow eyebrow--center">More receipts</p>
              <h2 id="proof-title" className="section__title">Proof It Works</h2>
            </div>

            <div className="proof-carousel" id="proofCarousel">
              <div className="proof-carousel__viewport">
                <div className="proof-carousel__track" id="proofTrack">
                  <div className="proof-carousel__slide">
                    <img
                      src="/prove-1.png"
                      alt="Student testimonial 1"
                      className="proof-carousel__image"
                      loading="lazy"
                    />
                  </div>
                  <div className="proof-carousel__slide">
                    <img
                      src="/prove-2.png"
                      alt="Student testimonial 2"
                      className="proof-carousel__image"
                      loading="lazy"
                    />
                  </div>
                  <div className="proof-carousel__slide">
                    <img
                      src="/prove-3.png"
                      alt="Student testimonial 3"
                      className="proof-carousel__image"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="proof-carousel__btn proof-carousel__btn--prev"
                id="proofPrev"
                aria-label="Previous proof image"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
              </button>
              <button
                type="button"
                className="proof-carousel__btn proof-carousel__btn--next"
                id="proofNext"
                aria-label="Next proof image"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
              </button>

              <div className="proof-carousel__dots" id="proofDots" role="tablist" aria-label="Proof image navigation" />
            </div>
          </div>
        </section>

        {/* ══════════ OFFER STACK ══════════ */}
        <section className="section section--offer" id="offer" aria-labelledby="offer-title">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow eyebrow--center">Everything included</p>
              <h2 id="offer-title" className="section__title">
                Everything You Get When You Enroll Today
              </h2>
              <p className="section__lead">
                A complete system worth over <strong>₦150,000</strong> — yours
                today for one low price.
              </p>
            </div>

            <div className="stack-grid" role="list">
              {STACK_ITEMS.map((s, i) => (
                <article className={`stack-card ${s.bonus ? "stack-card--bonus" : "stack-card--core"}`} role="listitem" key={i}>
                  <span className={`stack-card__tag ${s.bonus ? "stack-card__tag--bonus" : ""}`}>{s.tag}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </article>
              ))}
            </div>

            <div className="receipt" role="region" aria-label="Price summary">
              <h3 className="receipt__title">Your Total Today</h3>
              <ul className="receipt__list" role="list">
                {STACK_ITEMS.map((s, i) => (
                  <li key={i}><span>{s.title}</span></li>
                ))}
              </ul>
              <div className="receipt__total">
                <span>Total value</span>
                <span className="receipt__strike">₦150,000</span>
              </div>
              <div className="receipt__price">
                <span>Today — just</span>
                <strong>₦10,000</strong>
              </div>
              <a href="https://selar.com" target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--xl receipt__cta">
                Enroll Now 
              </a>
              <p className="receipt__trust">
                🔒 Secure checkout on Selar · ⚡ Instant access ·
              </p>
            </div>
          </div>
        </section>

        {/* ══════════ TRUST ══════════ */}
        <section
          className="section section--guarantee"
          id="trust"
          aria-labelledby="trust-title"
        >
          <div className="container guarantee__grid">
            <div className="guarantee__badge" aria-hidden="true">
              <svg viewBox="0 0 120 120" width="160" height="160">
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#7C3AED" />
                  </linearGradient>
                </defs>

                <circle cx="60" cy="60" r="56" fill="url(#g1)" />
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeDasharray="3 4"
                  opacity="0.5"
                />

                <text
                  x="60"
                  y="50"
                  textAnchor="middle"
                  fill="#fff"
                  fontFamily="Space Grotesk, sans-serif"
                  fontWeight="800"
                  fontSize="28"
                >
                  500+
                </text>

                <text
                  x="60"
                  y="72"
                  textAnchor="middle"
                  fill="#fff"
                  fontFamily="Space Grotesk, sans-serif"
                  fontWeight="700"
                  fontSize="11"
                  letterSpacing="2"
                >
                  STUDENTS
                </text>

                <text
                  x="60"
                  y="88"
                  textAnchor="middle"
                  fill="#fff"
                  fontFamily="Space Grotesk, sans-serif"
                  fontWeight="600"
                  fontSize="9"
                  letterSpacing="2"
                >
                  TRAINED
                </text>
              </svg>
            </div>

            <div className="guarantee__copy">
              <p className="eyebrow">Learn with confidence</p>

              <h2
                id="trust-title"
                className="section__title section__title--left"
              >
                You're Joining Hundreds of Students Learning AI Web Design
              </h2>

              <p className="section__lead section__lead--left">
                This isn't just another online course. You're joining a growing
                community of students learning practical AI web design skills that can
                be turned into real income.
              </p>

              <p>
                You'll receive lifetime access to all lessons, future updates,
                downloadable templates, and our private student community where you can
                ask questions, share your work, and receive guidance whenever you need
                it.
              </p>

              <p className="guarantee__closer">
                You're never learning alone.
              </p>
            </div>
          </div>
        </section>

        {/* ══════════ WHO FOR / NOT FOR ══════════ */}
        <section className="section section--who" aria-labelledby="who-title">
          <div className="container">
            <h2 id="who-title" className="section__title sr-only">
              Who this is for
            </h2>
            <div className="who__grid">
              <div className="who__col who__col--yes">
                <h3>
                  <span className="who__icon who__icon--yes" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  This Is For You If...
                </h3>
                <ul role="list">
                  <li>You&apos;re a complete beginner who wants a real, in-demand digital skill.</li>
                  <li>You&apos;re a student or graduate ready to earn your first online income.</li>
                  <li>You&apos;re a 9-to-5er who wants a profitable side skill using AI.</li>
                  <li>You&apos;re a freelancer or entrepreneur ready to raise your rates.</li>
                  <li>You&apos;re willing to follow a proven process and put in the work.</li>
                </ul>
              </div>
              <div className="who__col who__col--no">
                <h3>
                  <span className="who__icon who__icon--no" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                  </span>
                  This Is NOT For You If...
                </h3>
                <ul role="list">
                  <li>You&apos;re looking for a &ldquo;get rich quick&rdquo; scheme with zero effort.</li>
                  <li>You&apos;re not willing to watch the lessons and actually build projects.</li>
                  <li>You already run a 7-figure web design agency and need nothing new.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════ FAQ ══════════ */}
        <section className="section section--faq" id="faq" aria-labelledby="faq-title">
          <div className="container container--narrow">
            <div className="section__head">
              <p className="eyebrow eyebrow--center">Questions, answered</p>
              <h2 id="faq-title" className="section__title">Frequently Asked Questions</h2>
            </div>

            <div className="faq" role="list">
              {FAQS.map((f, i) => (
                <details className="faq__item" role="listitem" key={i}>
                  <summary>
                    <span>{f.q}</span>
                    <span className="faq__toggle" aria-hidden="true">
                      <svg className="faq__plus" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                      <svg className="faq__minus" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /></svg>
                    </span>
                  </summary>
                  <div className="faq__answer"><p>{f.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════ URGENCY ══════════ */}
        <section className="section section--urgency" aria-labelledby="urgency-title">
          <div className="container container--narrow">
            <p className="eyebrow eyebrow--center eyebrow--accent">Limited enrollment</p>
            <h2 id="urgency-title" className="section__title">
              The Price Goes Up When the Next Cohort Opens
            </h2>
            <p className="section__lead">
              At ₦10,000, this is the lowest the masterclass will ever be. Every
              month you wait is another month of client income, portfolio pieces,
              and confidence you&apos;re leaving on the table.
            </p>
            <a href="https://selar.com" target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--xl">
              Secure Your Spot — ₦10,000
            </a>
          </div>
        </section>

        {/* ══════════ FINAL CLOSE ══════════ */}
        <section className="section section--final" aria-labelledby="final-title">
          <div className="container container--narrow">
            <h2 id="final-title" className="section__title">
              This Is Your Decision Point.
            </h2>
            <p className="section__lead">
              In 30 days, you&apos;ll either be exactly where you are now —
              watching other people get paid to build websites — or you&apos;ll
              have a portfolio, a process, and your first paying client. The only
              difference is one decision you make today. For less than the price
              of a night out, you get the complete system, the templates, the ads
              courses, the community and the mentorship.
            </p>
            <a href="https://selar.com" target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--xl btn--block">
              Enroll Now 
            </a>
            <ul className="final__trust" role="list">
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                Instant access
              </li>
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                Lifetime updates
              </li>
              <li>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
                joining our private student community
              </li>
            </ul>
          </div>
        </section>
      </main>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="footer" role="contentinfo">
        <div className="container footer__inner">
          <p>© 2025 Muraina Olamide Sherif. All rights reserved.</p>
          <nav className="footer__links" aria-label="Footer">
            <a href="#">Privacy Policy</a>
            <span aria-hidden="true">·</span>
            <a href="#">Terms</a>
            <span aria-hidden="true">·</span>
            <a href="https://wa.link/8m5wp3" target="_blank" rel="noopener noreferrer">
              Contact on WhatsApp
            </a>
          </nav>
        </div>
      </footer>

      {/* ══════════ STICKY MOBILE CTA ══════════ */}
      <a href="https://selar.com" target="_blank" rel="noopener noreferrer" className="mobile-cta" aria-label="Enroll now">
        <span className="mobile-cta__label">Enroll Now</span>
        <span className="mobile-cta__price"></span>
      </a>

      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  );
}

/* ── DATA ── */

const PAIN_POINTS = [
  `"I've watched dozens of YouTube tutorials but I still can't build a website that looks professional."`,
  `"I thought I had to learn HTML, CSS and JavaScript for years before I could ever charge for a website."`,
  `"I've tried Wix, WordPress and Canva — but my sites never look like the ones designers charge real money for."`,
  `"I want to earn online, but I don't have one skill that people will actually pay me for."`,
  `"I watch other people land ₦80k, ₦150k, even ₦500k website clients — while I'm still stuck at zero."`,
];

const LESSONS = [
  { title: "Foundations of Premium Web Design With AI", body: "The modern designer's mindset, the AI stack you'll use, and the design principles that make sites look premium — not templated.", value: "₦8,000", icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>` },
  { title: "Build Your First Client-Ready Website in Under 2 Hours", body: "A step-by-step build-along where you ship a complete, professional website from scratch using AI — your first portfolio piece.", value: "₦12,000", icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>` },
  { title: "Mastering AI Prompts That Generate Production-Ready Code", body: "The exact prompts, frameworks and tweaks that turn AI output into clean, responsive, client-ready websites every time.", value: "₦10,000", icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>` },
  { title: "Responsive Design & Mobile-First Layouts", body: "Design websites that look flawless on every device — the skill that separates ₦20k jobs from ₦200k jobs.", value: "₦8,000", icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>` },
  { title: "Hosting, Domains & Going Live Like a Pro", body: "The complete deployment playbook — buy a domain, host it properly, connect SSL, and hand clients a professional live link.", value: "₦6,000", icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>` },
  { title: "Pricing Your Work & Landing Your First Paying Client", body: "How to price with confidence, write proposals that close, and close your first client within your first 30 days.", value: "₦15,000", icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>` },
  { title: "Build a Portfolio That Converts Browsers Into Buyers", body: "The portfolio framework top designers use — case studies, testimonials and offers that make strangers trust you instantly.", value: "₦8,000", icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>` },
  { title: "Scale Into a Full-Time Web Design Business", body: "Turn one client into ten. Build systems, raise prices, outsmart competition and build a real business — not just a side gig.", value: "₦12,000", icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>` },
];

const TESTIMONIALS = [
  { quote: "I landed my first ₦80,000 website client just three weeks after enrolling. Muraina's process is so clear that I stopped overthinking and just started building.", name: "Aisha K.", role: "Student · Lagos", initials: "AK" },
  { quote: "I went from zero clients to 5 paying clients in 60 days. The bonus TikTok and Facebook ads courses alone are worth more than the ₦10k I paid.", name: "Daniel O.", role: "Freelance Designer · Abuja", initials: "DO" },
  { quote: "I run my own web design agency now — from my phone. The community and mentorship were the game changers. I always have someone to ask when I'm stuck.", name: "Blessing A.", role: "Agency Owner · Port Harcourt", initials: "BA" },
];

const STACK_ITEMS = [
  {
    tag: "Core Masterclass",
    title: "AI Web Design Masterclass",
    desc: "8 practical lessons that take you from beginner to paid web designer.",
    bonus: false,
  },
  {
    tag: "Bonus #1",
    title: "Premium Website Templates Library",
    desc: "Ready-to-sell templates you can customize and deliver to clients immediately.",
    bonus: true,
  },
  {
    tag: "Bonus #2",
    title: "Facebook Ads Masterclass",
    desc: "The exact Facebook Ads framework to attract high-paying clients on autopilot.",
    bonus: true,
  },
  {
    tag: "Bonus #3",
    title: "Private Student Community",
    desc: "Direct access to a private community of students and working designers for feedback, wins and accountability.",
    bonus: true,
  },
  {
    tag: "Bonus #4",
    title: "1-on-1 Mentorship Access",
    desc: "Get your questions answered and unblock fast with direct mentorship from Muraina.",
    bonus: true,
  },
];

const FAQS = [
  { q: "Do I need any coding experience to take this masterclass?", a: "No. The masterclass is built specifically for complete beginners. If you can use a smartphone and follow instructions, you can do this. We use AI tools that generate the code for you." },
  { q: "How long do I have access to the lessons?", a: "Lifetime access. Once you enroll, you can watch the lessons, download the templates and revisit everything as many times as you want — including future updates." },
  { q: "How quickly can I actually land my first client?", a: "Most students who follow the process land their first paying client within 30 days. Some do it in under two weeks. Your speed depends on how consistently you apply what you learn." },
  { q: "Do I need a powerful laptop or expensive software?", a: "No. Any basic laptop from the last 7–8 years works. The AI tools we use are browser-based and mostly free or very low cost. No expensive software required." },
  { q: "What if I get stuck or have questions?", a: "You'll have direct access to the private student community and 1-on-1 mentorship. You'll never be stuck alone — ask, get answers, keep moving." },
  { q: "Is the ₦10,000 a one-time payment?", a: "Yes. One payment of ₦10,000 and you get lifetime access to everything — no monthly fees, no upsells." },
  { q: "What's the refund policy?", a: "You're covered by a 7-day money-back guarantee. If you go through the lessons and honestly feel it's not for you, send a message within 7 days and you'll get a full refund." },
  { q: "How do I get access after paying?", a: "Instantly. Once your payment on Selar is confirmed, you'll receive access to the masterclass platform, templates and the private community within minutes — straight to your email." },
];

/* ── INLINE CSS ── */
const STYLES = `
/* ═══════════════════════════════════════════
   ROOT TOKENS (from CLAUDE.md)
   ═══════════════════════════════════════════ */
:root {
  --color-primary: #0F172A;
  --color-primary-dark: #020617;
  --color-accent: #3B82F6;
  --color-accent-dark: #2563EB;
  --color-secondary: #7C3AED;
  --color-conversion: #F97316;
  --color-bg: #020617;
  --color-surface: #111827;
  --color-surface-light: #1E293B;
  --color-text: #FFFFFF;
  --color-text-muted: #CBD5E1;
  --color-border: #334155;
  --color-success: #22C55E;
  --color-warning: #F59E0B;
  --color-error: #EF4444;
  --font-display: "Space Grotesk", system-ui, sans-serif;
  --font-body: "Inter", system-ui, sans-serif;
  --fs-display: clamp(2.4rem, 6.5vw, 5.2rem);
  --fs-h2: clamp(2rem, 4.5vw, 3.4rem);
  --fs-h3: 1.6rem;
  --fs-large-body: 1.25rem;
  --fs-body: 1.0625rem;
  --fs-small: 0.9375rem;
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-6: 24px; --space-8: 32px; --space-12: 48px; --space-16: 64px;
  --space-24: 96px; --space-32: 128px; --space-40: 160px;
  --radius-sm: 10px; --radius-md: 18px; --radius-lg: 28px; --radius-pill: 999px;
  --shadow-subtle: 0 8px 20px rgba(0,0,0,.18);
  --shadow-medium: 0 20px 45px rgba(0,0,0,.28);
  --shadow-large: 0 30px 80px rgba(0,0,0,.35);
  --container-max: 1200px;
  --container-narrow: 820px;
}

/* RESET */
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;font-family:var(--font-body);font-size:var(--fs-body);line-height:1.7;color:var(--color-text);background:var(--color-bg);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;overflow-x:hidden}
img{max-width:100%;height:auto;display:block}
a{color:inherit;text-decoration:none}
button{font-family:inherit;cursor:pointer}
h1,h2,h3{font-family:var(--font-display);font-weight:800;margin:0;line-height:1.05;letter-spacing:-0.02em;color:var(--color-text)}
p{margin:0 0 1em;color:var(--color-text-muted)}
p:last-child{margin-bottom:0}
ul{margin:0;padding:0;list-style:none}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}

/* CONTAINER */
.container{width:100%;max-width:var(--container-max);margin:0 auto;padding:0 var(--space-6)}
.container--narrow{max-width:var(--container-narrow)}

.gradient-text{background:linear-gradient(135deg,var(--color-accent) 0%,var(--color-secondary) 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}

/* ═══════ BUTTONS ═══════ */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;font-family:var(--font-display);font-weight:700;border:0;border-radius:var(--radius-pill);padding:0 var(--space-8);height:60px;background:var(--color-accent);color:#fff;transition:transform .25s ease,background .25s ease,box-shadow .25s ease;box-shadow:0 10px 30px rgba(59,130,246,.35);white-space:nowrap;text-align:center;cursor:pointer}
.btn:hover,.btn:focus-visible{background:linear-gradient(135deg,var(--color-accent) 0%,var(--color-secondary) 100%);transform:translateY(-4px);box-shadow:0 20px 40px rgba(59,130,246,.45);outline:none}
.btn--sm{height:44px;padding:0 var(--space-6);font-size:var(--fs-small)}
.btn--lg{height:64px;padding:0 var(--space-12);font-size:1.1rem}
.btn--xl{height:72px;padding:0 var(--space-12);font-size:1.2rem}
.btn--block{width:100%;max-width:520px}

/* ═══════ ANNOUNCEMENT BAR ═══════ */
.announcement{background:linear-gradient(90deg,var(--color-conversion),#EA580C);color:#fff;font-size:var(--fs-small);font-weight:500;padding:10px 0}
.announcement__inner{display:flex;align-items:center;justify-content:center;gap:var(--space-6);flex-wrap:wrap;text-align:center}
.announcement__text{display:inline-flex;align-items:center;gap:8px;color:#fff;margin:0;font-weight:600}
.announcement__dot{width:8px;height:8px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px rgba(255,255,255,.25);animation:pulse 1.6s ease-in-out infinite}
.announcement__cta{color:#fff;font-weight:700;text-decoration:underline;text-underline-offset:3px}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}

/* ═══════ NAVIGATION ═══════ */
.nav{position:sticky;top:0;z-index:50;background:rgba(2,6,23,0);backdrop-filter:blur(0);transition:background .3s ease,backdrop-filter .3s ease,border-color .3s ease;border-bottom:1px solid transparent}
.nav--scrolled{background:rgba(2,6,23,0.85);backdrop-filter:blur(14px);border-bottom-color:var(--color-border)}
.nav__inner{display:flex;align-items:center;justify-content:space-between;height:72px;gap:var(--space-6)}
.nav__logo{display:inline-flex;align-items:center;gap:10px;font-family:var(--font-display);font-weight:700;font-size:1.1rem;color:#fff}
.nav__logo-mark{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,var(--color-accent),var(--color-secondary));color:#fff}
.nav__links{display:flex;gap:var(--space-8)}
.nav__links a{color:var(--color-text-muted);font-size:var(--fs-small);font-weight:500;transition:color .2s ease}
.nav__links a:hover{color:#fff}
.nav__cta{flex-shrink:0}
@media(max-width:900px){.nav__links{display:none}}

/* ═══════ EYEBROW / SECTION HEADS ═══════ */
.eyebrow{display:inline-block;font-family:var(--font-display);font-size:var(--fs-small);font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--color-accent);padding:8px 14px;border:1px solid rgba(59,130,246,.35);background:rgba(59,130,246,.08);border-radius:var(--radius-pill);margin-bottom:var(--space-6)}
.eyebrow--center{display:inline-block}
.eyebrow--accent{color:var(--color-conversion);border-color:rgba(249,115,22,.4);background:rgba(249,115,22,.1)}

.section{padding:var(--space-24) 0;position:relative}
@media(max-width:768px){.section{padding:var(--space-24) 0}}

.section__head{text-align:center;max-width:720px;margin:0 auto var(--space-16)}
.section__title{font-size:var(--fs-h2);font-weight:700;line-height:1.1;text-align:center;margin-bottom:var(--space-6)}
.section__title--left{text-align:left}
.section__lead{font-size:var(--fs-large-body);color:var(--color-text-muted);text-align:center;max-width:720px;margin:0 auto}
.section__lead--left{text-align:left;margin-left:0}
.section__closing{text-align:center;font-weight:600;color:#fff;margin-top:var(--space-12);font-size:1.1rem}
.section__transition{text-align:center;font-family:var(--font-display);font-weight:700;font-size:1.4rem;color:var(--color-accent);margin-top:var(--space-8)}

/* ═══════ HERO ═══════ */
.hero{position:relative;padding:var(--space-32) 0 var(--space-24);overflow:hidden;background:var(--color-primary-dark)}
.hero__bg{position:absolute;inset:0;z-index:0;background:radial-gradient(circle at 20% 20%,rgba(59,130,246,.25),transparent 45%),radial-gradient(circle at 80% 30%,rgba(124,58,237,.25),transparent 45%),radial-gradient(circle at 50% 100%,rgba(59,130,246,.15),transparent 55%),var(--color-primary-dark)}
.hero__bg::after{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:60px 60px;mask-image:radial-gradient(ellipse at center,#000 30%,transparent 70%);-webkit-mask-image:radial-gradient(ellipse at center,#000 30%,transparent 70%)}
.hero__inner{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;text-align:center;max-width:960px;margin:0 auto}
.hero__title{font-size:var(--fs-display);font-weight:800;line-height:.98;letter-spacing:-0.04em;margin-bottom:var(--space-8)}
.hero__sub{font-size:1.25rem;color:var(--color-text-muted);max-width:720px;margin:0 auto var(--space-12)}
.hero__mockup-wrap{position:relative;width:100%;max-width:860px;margin-bottom:var(--space-4);border-radius:var(--radius-lg);overflow:hidden;border:1px solid var(--color-border);box-shadow:var(--shadow-large)}
.hero__mockup{display:block;width:100%;height:auto}
.hero__badges{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--space-4);margin:var(--space-8) 0 var(--space-12)}
.badge{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;background:rgba(255,255,255,.04);border:1px solid var(--color-border);border-radius:var(--radius-pill);color:var(--color-text-muted);font-size:var(--fs-small);font-weight:500}
.badge svg{color:var(--color-accent)}
.hero__cta{margin-bottom:var(--space-6)}
.hero__trust{font-size:var(--fs-small);color:var(--color-text-muted);text-align:center}

/* ═══════ PROBLEM / PAIN ═══════ */
.section--problem{background:var(--color-bg)}
.pain-list{display:flex;flex-direction:column;gap:var(--space-4);margin:var(--space-12) auto 0;max-width:760px}
.pain-list li{display:flex;align-items:flex-start;gap:var(--space-4);padding:var(--space-6);background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-md);color:var(--color-text);font-size:1.1rem;line-height:1.55}
.pain-list__icon{flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.35);border-radius:50%;color:var(--color-error)}

/* ═══════ AGITATION ═══════ */
.section--agitation{background:linear-gradient(180deg,var(--color-bg),var(--color-surface))}
.section--agitation .section__lead{color:#fff;font-size:1.4rem}

/* ═══════ INTRO ═══════ */
.section--intro{background:var(--color-surface)}
.intro__grid{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-16);align-items:center}
.intro__visual{position:relative}
.intro__visual img{position:relative;z-index:2;border-radius:var(--radius-lg);box-shadow:var(--shadow-large);border:1px solid var(--color-border)}
.intro__glow{position:absolute;inset:-20px;z-index:1;background:radial-gradient(circle,rgba(59,130,246,.4),transparent 60%);filter:blur(40px)}
.intro__float{position:absolute;z-index:3;padding:12px 18px;background:rgba(17,24,39,.9);border:1px solid var(--color-border);border-radius:var(--radius-md);backdrop-filter:blur(10px);font-size:var(--fs-small);font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:var(--shadow-medium);color:#fff}
.intro__float strong{color:var(--color-success);font-family:var(--font-display);font-size:1rem}
.intro__float span{color:var(--color-text-muted);font-weight:500}
.intro__float--1{top:20px;left:-16px}
.intro__float--2{bottom:30px;right:-16px;flex-direction:column;align-items:flex-start;gap:2px}
.intro__float-dot{width:8px;height:8px;border-radius:50%;background:var(--color-error);box-shadow:0 0 0 4px rgba(239,68,68,.25)}
.intro__copy .btn{margin-top:var(--space-8)}
@media(max-width:900px){.intro__grid{grid-template-columns:1fr;gap:var(--space-12)}.intro__float--1{left:8px}.intro__float--2{right:8px}}

/* ═══════ LESSON GRID ═══════ */
.section--inside{background:var(--color-bg)}
.lesson-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:var(--space-6)}
.lesson{position:relative;padding:var(--space-8);background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-lg);transition:transform .3s ease,border-color .3s ease,background .3s ease}
.lesson:hover{transform:translateY(-4px);border-color:rgba(59,130,246,.5);background:var(--color-surface-light)}
.lesson__num{position:absolute;top:var(--space-6);right:var(--space-6);font-family:var(--font-display);font-weight:800;font-size:2.2rem;color:rgba(255,255,255,.06);line-height:1}
.lesson__icon{display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;background:linear-gradient(135deg,rgba(59,130,246,.18),rgba(124,58,237,.18));border:1px solid rgba(59,130,246,.35);border-radius:var(--radius-sm);color:var(--color-accent);margin-bottom:var(--space-6)}
.lesson__title{font-size:1.2rem;font-weight:700;line-height:1.3;margin-bottom:var(--space-3)}
.lesson__body{font-size:var(--fs-body);color:var(--color-text-muted);margin-bottom:var(--space-6)}
.lesson__value{display:inline-block;padding:6px 12px;background:rgba(249,115,22,.12);border:1px solid rgba(249,115,22,.35);color:var(--color-conversion);border-radius:var(--radius-pill);font-size:var(--fs-small);font-weight:600}
@media(max-width:768px){.lesson-grid{grid-template-columns:1fr}}

/* ═══════ CREATOR ═══════ */
.section--creator{background:var(--color-surface)}
.creator__grid{display:grid;grid-template-columns:0.9fr 1.1fr;gap:var(--space-16);align-items:center}
.creator__photo-wrap{position:relative}
.creator__photo-glow{position:absolute;inset:-30px;background:radial-gradient(circle,rgba(124,58,237,.35),transparent 60%);filter:blur(50px);z-index:0}
.creator__photo{position:relative;z-index:1;border-radius:var(--radius-lg);border:1px solid var(--color-border);box-shadow:var(--shadow-large);aspect-ratio:4/5;object-fit:cover;width:100%}
.creator__copy .section__lead{margin-bottom:var(--space-6)}
.creator__copy p{font-size:1.0625rem}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space-4);margin-top:var(--space-8)}
.stat{padding:var(--space-6);background:var(--color-surface-light);border:1px solid var(--color-border);border-radius:var(--radius-md);text-align:center}
.stat strong{display:block;font-family:var(--font-display);font-weight:800;font-size:2rem;color:#fff;line-height:1;margin-bottom:6px}
.stat span{font-size:var(--fs-small);color:var(--color-text-muted)}
@media(max-width:900px){.creator__grid{grid-template-columns:1fr;gap:var(--space-12)}.creator__photo{max-width:420px;margin:0 auto}}

/* ═══════ TESTIMONIALS ═══════ */
.section--results{background:var(--color-bg)}
.testimonial-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space-6)}
.testimonial{padding:var(--space-8);background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-lg);display:flex;flex-direction:column;gap:var(--space-4)}
.testimonial__stars{display:flex;gap:2px;color:var(--color-warning)}
.testimonial__quote{font-size:1.0625rem;color:#fff;line-height:1.6;flex:1}
.testimonial__author{display:flex;align-items:center;gap:var(--space-3)}
.testimonial__avatar{width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,var(--color-accent),var(--color-secondary));color:#fff;font-weight:700;font-family:var(--font-display);display:inline-flex;align-items:center;justify-content:center;font-size:var(--fs-small);flex-shrink:0}
.testimonial__author strong{display:block;color:#fff;font-weight:700}
.testimonial__author span{font-size:var(--fs-small);color:var(--color-text-muted)}
@media(max-width:900px){.testimonial-grid{grid-template-columns:1fr}}

/* ═══════ PROOF CAROUSEL ═══════ */
.section--proof{background:var(--color-surface)}
.proof-carousel{position:relative;max-width:560px;margin:0 auto}
.proof-carousel__viewport{overflow:hidden;border-radius:var(--radius-lg);border:1px solid var(--color-border);box-shadow:var(--shadow-large);background:var(--color-surface-light)}
.proof-carousel__track{display:flex;transition:transform .45s cubic-bezier(.4,0,.2,1)}
.proof-carousel__slide{flex:0 0 100%;width:100%}
.proof-carousel__image{width:100%;height:auto;display:block}
.proof-carousel__btn{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;background:rgba(2,6,23,.75);border:1px solid var(--color-border);color:#fff;display:inline-flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);transition:background .2s ease,transform .2s ease}
.proof-carousel__btn:hover{background:var(--color-accent);transform:translateY(-50%) scale(1.06)}
.proof-carousel__btn--prev{left:-6px}
.proof-carousel__btn--next{right:-6px}
.proof-carousel__dots{display:flex;justify-content:center;gap:8px;margin-top:var(--space-6)}
.proof-carousel__dot{width:9px;height:9px;border-radius:50%;background:var(--color-border);border:0;padding:0;cursor:pointer;transition:background .2s ease,transform .2s ease}
.proof-carousel__dot--active{background:var(--color-accent);transform:scale(1.25)}
@media(max-width:600px){.proof-carousel__btn{width:38px;height:38px}.proof-carousel__btn--prev{left:4px}.proof-carousel__btn--next{right:4px}}

/* ═══════ OFFER STACK ═══════ */
.section--offer{background:linear-gradient(180deg,var(--color-surface) 0%,var(--color-bg) 100%)}
.stack-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space-6);margin-bottom:var(--space-16)}
.stack-card{padding:var(--space-8);background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-lg);display:flex;flex-direction:column;gap:var(--space-3)}
.stack-card--core{border-color:rgba(59,130,246,.45);background:linear-gradient(180deg,rgba(59,130,246,.08),var(--color-surface));grid-column:span 3}
.stack-card--bonus{border-left:4px solid var(--color-conversion)}
.stack-card__tag{display:inline-block;align-self:flex-start;padding:4px 12px;background:rgba(59,130,246,.12);color:var(--color-accent);border:1px solid rgba(59,130,246,.35);border-radius:var(--radius-pill);font-family:var(--font-display);font-weight:600;font-size:0.75rem;letter-spacing:.08em;text-transform:uppercase}
.stack-card__tag--bonus{background:rgba(249,115,22,.12);color:var(--color-conversion);border-color:rgba(249,115,22,.4)}
.stack-card h3{font-size:1.25rem;font-weight:700}
.stack-card p{color:var(--color-text-muted);font-size:1rem;flex:1}
.stack-card__value{display:inline-block;align-self:flex-start;padding:6px 12px;background:rgba(255,255,255,.05);color:var(--color-text-muted);border-radius:var(--radius-pill);font-size:var(--fs-small);font-weight:600}

.receipt{max-width:620px;margin:0 auto;padding:var(--space-12);background:var(--color-surface-light);border:1px solid var(--color-border);border-radius:var(--radius-lg);box-shadow:var(--shadow-large);text-align:center}
.receipt__title{font-size:1.5rem;margin-bottom:var(--space-8);font-family:var(--font-display);font-weight:700;color:#fff}
.receipt__list{display:flex;flex-direction:column;gap:var(--space-3);margin-bottom:var(--space-8);text-align:left}
.receipt__list li{display:flex;justify-content:space-between;padding-bottom:var(--space-3);border-bottom:1px dashed var(--color-border);color:var(--color-text-muted);font-size:1rem}
.receipt__list li:last-child{border-bottom:0}
.receipt__total{display:flex;justify-content:space-between;align-items:center;padding:var(--space-4) 0;margin-bottom:var(--space-4);border-top:1px solid var(--color-border);font-size:1.1rem}
.receipt__strike{text-decoration:line-through;text-decoration-color:var(--color-error);text-decoration-thickness:2px;color:var(--color-text-muted);font-family:var(--font-display);font-weight:700}
.receipt__price{display:flex;flex-direction:column;gap:6px;margin-bottom:var(--space-8)}
.receipt__price span{color:var(--color-text-muted);font-size:1rem}
.receipt__price strong{font-family:var(--font-display);font-weight:800;font-size:clamp(3rem,8vw,4.5rem);line-height:1;color:var(--color-accent);letter-spacing:-0.03em}
.receipt__cta{width:100%}
.receipt__trust{margin-top:var(--space-6);font-size:var(--fs-small);color:var(--color-text-muted)}
@media(max-width:900px){.stack-grid{grid-template-columns:1fr}.stack-card--core{grid-column:span 1}}

/* ═══════ GUARANTEE ═══════ */
.section--guarantee{background:var(--color-surface)}
.guarantee__grid{display:grid;grid-template-columns:auto 1fr;gap:var(--space-12);align-items:center;max-width:960px;margin:0 auto}
.guarantee__badge{display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 20px 40px rgba(59,130,246,.35))}
.guarantee__closer{font-family:var(--font-display);font-weight:700;color:#fff;font-size:1.2rem;margin-top:var(--space-6)}
@media(max-width:768px){.guarantee__grid{grid-template-columns:1fr;text-align:center}.guarantee__badge{justify-content:center}}

/* ═══════ WHO FOR / NOT FOR ═══════ */
.section--who{background:var(--color-bg)}
.who__grid{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-6)}
.who__col{padding:var(--space-8);border-radius:var(--radius-lg);border:1px solid var(--color-border)}
.who__col--yes{background:rgba(34,197,94,.05);border-color:rgba(34,197,94,.35)}
.who__col--no{background:rgba(239,68,68,.05);border-color:rgba(239,68,68,.35)}
.who__col h3{display:flex;align-items:center;gap:10px;font-size:1.3rem;margin-bottom:var(--space-6)}
.who__icon{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%}
.who__icon--yes{background:rgba(34,197,94,.15);color:var(--color-success)}
.who__icon--no{background:rgba(239,68,68,.15);color:var(--color-error)}
.who__col ul{display:flex;flex-direction:column;gap:var(--space-3)}
.who__col li{display:flex;align-items:flex-start;gap:10px;color:var(--color-text-muted);font-size:1rem;padding-left:28px;position:relative}
.who__col--yes li::before{content:"";position:absolute;left:0;top:6px;width:16px;height:16px;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2322C55E' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><polyline points='20 6 9 17 4 12'/></svg>")}
.who__col--no li::before{content:"";position:absolute;left:0;top:6px;width:16px;height:16px;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23EF4444' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><line x1='18' y1='6' x2='6' y2='18'/><line x1='6' y1='6' x2='18' y2='18'/></svg>")}
@media(max-width:768px){.who__grid{grid-template-columns:1fr}}

/* ═══════ FAQ ═══════ */
.section--faq{background:var(--color-surface)}
.faq{display:flex;flex-direction:column;gap:var(--space-3)}
.faq__item{background:var(--color-surface-light);border:1px solid var(--color-border);border-radius:var(--radius-md);overflow:hidden;transition:border-color .2s ease}
.faq__item[open]{border-color:rgba(59,130,246,.4)}
.faq__item summary{display:flex;align-items:center;justify-content:space-between;gap:var(--space-4);padding:var(--space-6);cursor:pointer;font-family:var(--font-display);font-weight:600;font-size:1.1rem;color:#fff;list-style:none}
.faq__item summary::-webkit-details-marker{display:none}
.faq__toggle{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;flex-shrink:0;border-radius:50%;background:rgba(59,130,246,.12);color:var(--color-accent)}
.faq__minus{display:none}
.faq__item[open] .faq__plus{display:none}
.faq__item[open] .faq__minus{display:block}
.faq__answer{padding:0 var(--space-6) var(--space-6);color:var(--color-text-muted);animation:faqFade .3s ease}
@keyframes faqFade{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}

/* ═══════ URGENCY ═══════ */
.section--urgency{background:linear-gradient(135deg,var(--color-primary) 0%,var(--color-primary-dark) 100%);text-align:center;border-top:1px solid var(--color-border);border-bottom:1px solid var(--color-border);position:relative;overflow:hidden}
.section--urgency::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 20% 50%,rgba(249,115,22,.25),transparent 50%),radial-gradient(circle at 80% 50%,rgba(59,130,246,.2),transparent 50%)}
.section--urgency .container{position:relative;z-index:1}
.section--urgency .section__lead{color:#fff;margin-bottom:var(--space-8)}

/* ═══════ FINAL CLOSE ═══════ */
.section--final{background:var(--color-bg);text-align:center}
.section--final .section__lead{margin-bottom:var(--space-8)}
.final__trust{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--space-6);margin-top:var(--space-8);color:var(--color-text-muted);font-size:var(--fs-small)}
.final__trust li{display:inline-flex;align-items:center;gap:6px}
.final__trust svg{color:var(--color-success)}

/* ═══════ FOOTER ═══════ */
.footer{background:var(--color-primary-dark);border-top:1px solid var(--color-border);padding:var(--space-8) 0;color:var(--color-text-muted);font-size:var(--fs-small)}
.footer__inner{display:flex;align-items:center;justify-content:space-between;gap:var(--space-6);flex-wrap:wrap}
.footer__links{display:flex;gap:var(--space-3);align-items:center}
.footer__links a:hover{color:#fff}

/* ═══════ STICKY MOBILE CTA ═══════ */
.mobile-cta{position:fixed;left:16px;right:16px;bottom:16px;z-index:60;display:none;align-items:center;justify-content:space-between;gap:var(--space-3);padding:14px 20px;background:var(--color-accent);color:#fff;border-radius:var(--radius-pill);box-shadow:0 20px 40px rgba(59,130,246,.5);font-family:var(--font-display);font-weight:700}
.mobile-cta__price{background:rgba(255,255,255,.18);padding:4px 12px;border-radius:var(--radius-pill);font-size:var(--fs-small)}
@media(max-width:768px){.mobile-cta{display:flex}.btn--xl{height:64px;font-size:1.05rem;padding:0 var(--space-8)}body{padding-bottom:80px}}

/* ═══════ REVEAL ANIMATION ═══════ */
.reveal{opacity:0;transform:translateY(24px);transition:opacity .7s ease,transform .7s ease}
.reveal.is-visible{opacity:1;transform:translateY(0)}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}.reveal{opacity:1;transform:none}}
`;

/* ── INLINE JS ── */
const SCRIPT = `
(function(){
  "use strict";
  var nav=document.getElementById("nav");
  if(nav){
    var onScroll=function(){
      if(window.scrollY>20)nav.classList.add("nav--scrolled");
      else nav.classList.remove("nav--scrolled");
    };
    window.addEventListener("scroll",onScroll,{passive:true});
    onScroll();
  }
  var faqItems=document.querySelectorAll(".faq__item");
  faqItems.forEach(function(item){
    item.addEventListener("toggle",function(){
      if(item.open){
        faqItems.forEach(function(other){
          if(other!==item&&other.open)other.open=false;
        });
      }
    });
  });
  var revealEls=document.querySelectorAll("section,.lesson,.stack-card,.testimonial,.stat,.who__col,.faq__item,.receipt,.proof-carousel");
  revealEls.forEach(function(el){el.classList.add("reveal")});
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){entry.target.classList.add("is-visible");io.unobserve(entry.target)}
      });
    },{threshold:0.1});
    revealEls.forEach(function(el){io.observe(el)});
  }else{revealEls.forEach(function(el){el.classList.add("is-visible")})}
  var heroCta=document.getElementById("hero-cta");
  var mobileCta=document.querySelector(".mobile-cta");
  if(heroCta&&mobileCta&&"IntersectionObserver" in window){
    var heroIo=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        mobileCta.style.transform=entry.isIntersecting?"translateY(120%)":"translateY(0)";
        mobileCta.style.transition="transform .3s ease";
      });
    },{threshold:0.1});
    heroIo.observe(heroCta);
  }
  document.querySelectorAll('a[href^="#"]').forEach(function(link){
    link.addEventListener("click",function(e){
      var id=link.getAttribute("href");
      if(!id||id==="#")return;
      var target=document.querySelector(id);
      if(!target)return;
      e.preventDefault();
      var offset=(nav?nav.offsetHeight:0)+8;
      var y=target.getBoundingClientRect().top+window.scrollY-offset;
      window.scrollTo({top:y,behavior:"smooth"});
    });
  });

  /* ── PROOF CAROUSEL ── */
  var carousel=document.getElementById("proofCarousel");
  if(carousel){
    var track=document.getElementById("proofTrack");
    var slides=track?Array.prototype.slice.call(track.children):[];
    var prevBtn=document.getElementById("proofPrev");
    var nextBtn=document.getElementById("proofNext");
    var dotsWrap=document.getElementById("proofDots");
    var index=0;
    var autoTimer=null;

    slides.forEach(function(_,i){
      var dot=document.createElement("button");
      dot.type="button";
      dot.className="proof-carousel__dot"+(i===0?" proof-carousel__dot--active":"");
      dot.setAttribute("aria-label","Go to image "+(i+1));
      dot.addEventListener("click",function(){goTo(i)});
      dotsWrap.appendChild(dot);
    });
    var dots=dotsWrap?Array.prototype.slice.call(dotsWrap.children):[];

    function update(){
      if(!track)return;
      track.style.transform="translateX(-"+(index*100)+"%)";
      dots.forEach(function(d,i){
        d.classList.toggle("proof-carousel__dot--active",i===index);
      });
    }
    function goTo(i){
      index=(i+slides.length)%slides.length;
      update();
      restartAuto();
    }
    function next(){goTo(index+1)}
    function prev(){goTo(index-1)}
    function restartAuto(){
      if(autoTimer)clearInterval(autoTimer);
      autoTimer=setInterval(next,4500);
    }

    if(nextBtn)nextBtn.addEventListener("click",next);
    if(prevBtn)prevBtn.addEventListener("click",prev);
    carousel.addEventListener("mouseenter",function(){if(autoTimer)clearInterval(autoTimer)});
    carousel.addEventListener("mouseleave",restartAuto);

    var touchStartX=0;
    if(track){
      track.addEventListener("touchstart",function(e){touchStartX=e.touches[0].clientX},{passive:true});
      track.addEventListener("touchend",function(e){
        var dx=e.changedTouches[0].clientX-touchStartX;
        if(dx>40)prev();
        else if(dx<-40)next();
      },{passive:true});
    }

    update();
    restartAuto();
  }
})();
`;