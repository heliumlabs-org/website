import React, { useRef } from 'react';
import { ContactDialog } from './ContactDialog.jsx';
import logo from './logo.svg';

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
            <p>Independent security testing for web applications and APIs.</p>
            <button className="button button-dark" type="button" onClick={openContact}>Get in touch</button>
          </div>
        </section>

        <section className="services" id="services" aria-labelledby="services-title">
          <div className="wrap">
            <h2 id="services-title">Services</h2>
            <div className="service-grid">
              <article>
                <h3>Web applications</h3>
                <p>Review how your application handles sign-in, permissions, sessions, and sensitive data.</p>
              </article>
              <article>
                <h3>APIs</h3>
                <p>Assess who can call your endpoints, what data they can access, and how the API enforces those limits.</p>
              </article>
              <article>
                <h3>Remediation retests</h3>
                <p>Verify that your changes address the original findings and document what still needs attention.</p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <a className="brand" href="#top"><img className="mark" src={logo} alt="" width="24" height="24" />Helium Labs</a>
        <button className="text-link" type="button" onClick={openContact}>Get in touch</button>
      </footer>
      <ContactDialog dialog={dialog} />
    </>
  );
}
