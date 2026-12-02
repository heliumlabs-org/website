import React, { useEffect, useRef, useState } from 'react';

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim();

export function ContactDialog({ dialog }) {
  const draftField = useRef(null);
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (draft) draftField.current.focus();
  }, [draft]);

  function clearDraft() {
    setDraft('');
    setStatus('');
  }

  function createDraft(event) {
    event.preventDefault();
    const { details, topic } = event.currentTarget.elements;
    const description = details.value.trim();
    if (!description) {
      details.setCustomValidity('Enter a short description of the project.');
      details.reportValidity();
      return;
    }

    const message = [
      'Hello Helium Labs,',
      '',
      'I’d like to discuss a security review.',
      '',
      'Scope: ' + topic.value,
      '',
      description,
    ].join('\n');

    if (contactEmail) {
      const subject = encodeURIComponent('Security testing inquiry — ' + topic.value);
      window.location.href = 'mailto:' + contactEmail + '?subject=' + subject +
        '&body=' + encodeURIComponent(message);
      return;
    }

    setStatus('');
    setDraft(message);
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus('Draft copied.');
    } catch {
      draftField.current.focus();
      draftField.current.select();
      setStatus('The draft is selected. Use your keyboard to copy it.');
    }
  }

  return (
    <dialog ref={dialog} id="inquiry" aria-labelledby="inquiry-title">
      <div className="dialog-top">
        <h2 id="inquiry-title">Get in touch</h2>
        <form method="dialog">
          <button className="close" type="submit" aria-label="Close dialog">×</button>
        </form>
      </div>
      <p id="contact-help">
        {contactEmail
          ? 'Tell us what needs testing and when. We’ll open a draft in your email app.'
          : 'Prepare a short brief for your security review, then copy your draft.'}
      </p>
      <form id="inquiry-form" onSubmit={createDraft}>
        <label htmlFor="topic">What needs testing?</label>
        <select id="topic" name="topic" onChange={clearDraft}>
          <option>Application testing</option>
          <option>API</option>
          <option>Source code review</option>
          <option>Remediation retest</option>
          <option>Something else</option>
        </select>
        <label htmlFor="details">Project details</label>
        <textarea
          id="details"
          name="details"
          rows={4}
          maxLength={1600}
          required
          placeholder="What are you building, and when do you need the review?"
          onChange={(event) => {
            event.currentTarget.setCustomValidity('');
            clearDraft();
          }}
        />
        <button className="button button-dark" type="submit">
          {contactEmail ? 'Open email draft' : 'Create inquiry draft'}
        </button>
        <div id="draft-panel" hidden={!draft}>
          <label htmlFor="draft">Your inquiry draft</label>
          <textarea ref={draftField} id="draft" rows={5} value={draft} readOnly />
          <button id="copy-draft" className="button button-outline" type="button" onClick={copyDraft}>
            Copy draft
          </button>
          <p id="draft-status" role="status">{status}</p>
        </div>
      </form>
    </dialog>
  );
}
