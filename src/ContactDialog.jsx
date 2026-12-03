import React, { useEffect, useRef, useState } from 'react';

const contactEmail = (import.meta.env.VITE_CONTACT_EMAIL ?? 'inquiry@heliumlabs.de').trim();
const contactLink = contactEmail ? `mailto:${contactEmail}` : '';

const inquiryFields = [
  ['name', 'Name'],
  ['email', 'Reply email'],
  ['organization', 'Company or team'],
  ['topic', 'Service'],
  ['environment', 'Environment'],
  ['projectUrl', 'Project URL'],
  ['targetDate', 'Target date'],
  ['access', 'Available access'],
];

function DraftPreview({ draft }) {
  const draftField = useRef(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    draftField.current.focus();
  }, [draft.body]);

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft.body);
      setStatus('Draft copied.');
    } catch {
      const field = draftField.current;
      if (!field) return;
      field.focus();
      field.select();
      setStatus('Draft selected. Use your keyboard to copy it.');
    }
  }

  return (
    <section className="inquiry-preview" aria-labelledby="draft-title">
      <h3 id="draft-title"><label htmlFor="draft">Your inquiry draft</label></h3>
      <textarea ref={draftField} id="draft" rows={6} value={draft.body} readOnly />
      <div className="inquiry-actions">
        {contactLink && (
          <a className="button button-dark" href={`${contactLink}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}>
            Open email draft
          </a>
        )}
        <button className="button button-outline" type="button" onClick={copyDraft}>Copy draft</button>
      </div>
      <p className="draft-status" role="status">{status}</p>
    </section>
  );
}

export function ContactDialog({ dialog }) {
  const [draft, setDraft] = useState(null);

  function createDraft(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const description = fields.get('details').trim();
    if (!description) {
      const details = form.elements.namedItem('details');
      details.setCustomValidity('Enter a short description of the project.');
      details.reportValidity();
      return;
    }

    const summary = [];
    for (const [field, label] of inquiryFields) {
      const value = fields.get(field).trim();
      if (value) summary.push(`${label}: ${value}`);
    }

    const body = [
      'Hello Helium Labs,',
      '',
      'I’d like to discuss a security review.',
      '',
      ...summary,
      '',
      'Project scope:',
      description,
    ].join('\n');
    const subject = `Security testing inquiry (${fields.get('topic')})`;
    setDraft({ subject, body });
  }

  return (
    <dialog ref={dialog} id="inquiry" aria-labelledby="inquiry-title" aria-describedby="contact-help">
      <div className="dialog-top">
        <div>
          <h2 id="inquiry-title">Get in touch</h2>
          <p id="contact-help">
            {contactLink
              ? <>Email <a href={contactLink}>{contactEmail}</a> or prepare a project brief below.</>
              : 'Prepare a project brief to review and copy.'}
          </p>
        </div>
        <form method="dialog">
          <button className="close" type="submit" aria-label="Close dialog">×</button>
        </form>
      </div>
      <form id="inquiry-form" onSubmit={createDraft} onChange={() => setDraft(null)}>
        <div className="inquiry-columns">
          <fieldset className="inquiry-group">
            <legend>Your details</legend>
            <div className="inquiry-fields">
              <div>
                <label htmlFor="inquiry-name">Name</label>
                <input id="inquiry-name" name="name" autoComplete="name" maxLength={100} />
              </div>
              <div>
                <label htmlFor="inquiry-email">Reply email</label>
                <input id="inquiry-email" name="email" type="email" autoComplete="email" maxLength={254} />
              </div>
              <div>
                <label htmlFor="inquiry-organization">Company or team</label>
                <input id="inquiry-organization" name="organization" autoComplete="organization" maxLength={120} />
              </div>
            </div>
          </fieldset>

          <fieldset className="inquiry-group">
            <legend>Review details</legend>
            <div className="inquiry-fields inquiry-fields-paired">
              <div>
                <label htmlFor="topic">Service</label>
                <select id="topic" name="topic" defaultValue="To be discussed">
                  <option value="To be discussed">Help me choose</option>
                  <option>Application testing</option>
                  <option>API testing</option>
                  <option>Source code review</option>
                  <option>Remediation retest</option>
                  <option>Multiple services</option>
                  <option>Something else</option>
                </select>
              </div>
              <div>
                <label htmlFor="inquiry-environment">Environment</label>
                <select id="inquiry-environment" name="environment">
                  <option value="">To be discussed</option>
                  <option>Development</option>
                  <option>Staging</option>
                  <option>Production</option>
                  <option>Multiple environments</option>
                </select>
              </div>
              <div className="inquiry-field-wide">
                <label htmlFor="inquiry-url">Project URL</label>
                <input id="inquiry-url" name="projectUrl" type="url" placeholder="https://" maxLength={300} />
              </div>
              <div>
                <label htmlFor="inquiry-date">Target date</label>
                <input id="inquiry-date" name="targetDate" type="date" />
              </div>
              <div>
                <label htmlFor="inquiry-access">Available access</label>
                <select id="inquiry-access" name="access">
                  <option value="">To be discussed</option>
                  <option>Test accounts</option>
                  <option>Source code</option>
                  <option>Test accounts and code</option>
                  <option>Public access only</option>
                </select>
              </div>
            </div>
          </fieldset>
        </div>

        <div className="inquiry-scope">
          <label htmlFor="details">Project scope <span className="field-note">Required</span></label>
          <textarea
            id="details"
            name="details"
            rows={4}
            maxLength={1600}
            required
            aria-describedby="scope-hint"
            placeholder="What should we test, and what are your priorities?"
            onChange={(event) => event.currentTarget.setCustomValidity('')}
          />
          <p className="field-note" id="scope-hint">Include key workflows or areas to avoid. Leave out passwords, API keys, and customer data.</p>
        </div>
        <div className="inquiry-actions">
          <button className="button button-dark" type="submit">Review inquiry draft</button>
        </div>
        {draft && <DraftPreview draft={draft} />}
      </form>
    </dialog>
  );
}
