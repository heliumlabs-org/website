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
        <nav aria-label="Main navigation">
          <a className="text-link" href="#services">Services</a>
        </nav>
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
              <img className="cleverpush-mark" src={cleverPushLogo} alt="CleverPush" width="1000" height="217" />
            </li>
            <li>
              <img className="rockstar-mark" src={rockstarLogo} alt="Rockstar Games (Cfx.re)" width="180" height="180" />
            </li>
          </ul>
        </section>

        <section className="services" id="services" aria-labelledby="services-title">
          <div className="wrap">
            <h2 id="services-title">What we test</h2>
            <div className="service-grid">
              <article>
                <h3>Application security testing</h3>
                <p>Test applications and their backends for weaknesses in sign-in, permissions, session handling, and sensitive data protection.</p>
              </article>
              <article>
                <h3>API security testing</h3>
                <p>Assess who can call your endpoints, what data they can access, and how the API enforces those limits.</p>
              </article>
              <article>
                <h3>Source code review</h3>
                <p>Review source code for weak access controls, unsafe data handling, and flaws in security-sensitive logic. Findings point engineers to the affected code and recommend fixes.</p>
              </article>
              <article>
                <h3>Remediation retests</h3>
                <p>Verify that your changes address the original findings and document what still needs attention.</p>
              </article>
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
        <a className="text-link" href="./legal-notice.html">Legal notice</a>
      </footer>
      <ContactDialog dialog={dialog} />
    </>
  );
}
