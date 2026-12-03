import React, { useRef } from 'react';
import { ContactDialog } from './ContactDialog.jsx';
import logo from './logo.svg';
import cleverPushLogo from './brands/cleverpush.svg';
import rockstarLogo from './brands/rockstar-games.png';

export function App() {
  const dialog = useRef(null);
  const openContact = () => dialog.current.showModal();

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="masthead wrap">
        <a className="brand" href="#top"><img className="mark" src={logo} alt="" width="24" height="24" />Helium Labs</a>

      </header>

      <main id="main">
        <section className="hero wrap" aria-labelledby="headline">
          <h1 id="headline">Security<span className="slash" aria-hidden="true">/</span><br />Testing</h1>
          <div className="hero-bottom">
            <p>Independent application and API security testing, with source code reviews. Get clear findings and know what to fix first.</p>
            <div className="hero-actions">
              <button className="button button-dark" type="button" onClick={openContact}>Get in touch</button>
              <a className="button button-outline" href="#research">Our research</a>
            </div>
          </div>
        </section>

        <section className="research wrap" id="research" aria-labelledby="research-title">
          <div className="research-intro">
            <h2 id="research-title">Selected research</h2>
            <p>A selection of our work on account security and platform vulnerabilities.</p>
            <a className="text-link" href="./findings/">View findings</a>
          </div>
          <ul className="research-logos">
            <li>
              <a href="./findings/#cleverpush">
                <img className="cleverpush-mark" src={cleverPushLogo} alt="CleverPush" width="1000" height="217" />
              </a>
            </li>
            <li>
              <a href="./findings/#cfx-re">
                <img className="rockstar-mark" src={rockstarLogo} alt="Rockstar Games" width="180" height="180" />
              </a>
            </li>
          </ul>
        </section>

        <section className="services" id="services" aria-labelledby="services-title">
          <div className="services-layout wrap">
            <h2 id="services-title">What we test</h2>
            <div>
              <div className="service-list">
                <article>
                  <h3>Applications</h3>
                  <p>Check sign-in, user roles, session handling, and access to sensitive data.</p>
                </article>
                <article>
                  <h3>APIs</h3>
                  <p>Check who can call your endpoints and what they can see or do.</p>
                </article>
                <article>
                  <h3>Source code review</h3>
                  <p>Trace security issues to the affected code and give engineers a concrete fix.</p>
                </article>
                <article>
                  <h3>Retesting</h3>
                  <p>Verify each fix and show which findings are resolved or still open.</p>
                </article>
              </div>
              <dl className="service-outcome">
                <dt>What you get</dt>
                <dd>Prioritized findings, recommended fixes, and retest results when included.</dd>
              </dl>
            </div>
          </div>
        </section>

        <section className="contact-cta wrap" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Want us to test your systems?</h2>
          <p>Tell us what you’re building, what you’d like tested, and when you need the review.</p>
          <button className="button button-dark" type="button" onClick={openContact}>Get in touch</button>
        </section>
      </main>

      <footer className="footer wrap">
        <a className="text-link" href="./legal-notice.html">Legal Notice</a>
      </footer>
      <ContactDialog dialog={dialog} />
    </>
  );
}
