'use client';

import { useEffect, useRef, useState } from 'react';

const CONTACT_EMAIL = 'mdrofiqulislam01516@gmail.com';
// FormSubmit gives a random alias for the address; using it keeps the email out
// of the request URL.
const FORMSUBMIT_ID = process.env.NEXT_PUBLIC_FORMSUBMIT_ID || CONTACT_EMAIL;
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${FORMSUBMIT_ID}`;
const MAX_LINKS = 2;

// These limits only slow down abuse made through this page. The FormSubmit
// endpoint is public, so they cannot stop a direct request to it.
const MIN_FILL_MS = 3000;
const COOLDOWN_MS = 60000;
const LAST_SENT_KEY = 'contact-last-sent';

// One line, no control characters: safe for names and email subjects.
const cleanLine = (value) => String(value || '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();

function getFormSubmitError(result, statusCode) {
  if (result && typeof result === 'object') {
    if (typeof result.message === 'string' && result.message.trim()) {
      return result.message.trim();
    }

    if (typeof result.error === 'string' && result.error.trim()) {
      return result.error.trim();
    }

    if (Array.isArray(result.errors) && result.errors.length) {
      return result.errors
        .map((item) => {
          if (typeof item === 'string') {
            return item;
          }

          return item && typeof item.message === 'string' ? item.message : '';
        })
        .filter(Boolean)
        .join(' ');
    }
  }

  if (statusCode) {
    return `FormSubmit could not send the message (HTTP ${statusCode}). Please try again or email directly.`;
  }

  return 'FormSubmit returned an unexpected response. Please try again or email directly.';
}

export default function Contact({ isPage = false }) {
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const Heading = isPage ? 'h1' : 'h2';
  const openedAt = useRef(0);
  const lastSentAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: silently accept bot submissions without sending an email.
    if (data.get('company')) {
      setStatus('sent');
      form.reset();
      return;
    }

    const name = cleanLine(data.get('name')).slice(0, 120);
    const email = cleanLine(data.get('email')).slice(0, 254);
    const messageText = String(data.get('message') || '').trim();

    if (!name || !email || !messageText) {
      setErrorMsg('Please complete all fields.');
      setStatus('error');
      return;
    }

    // Link-stuffed messages are the usual spam, and they drag the sender's
    // reputation down with the mail provider.
    if ((`${name} ${messageText}`.match(/https?:\/\/|www\./gi) || []).length > MAX_LINKS) {
      setErrorMsg(`Please include no more than ${MAX_LINKS} links.`);
      setStatus('error');
      return;
    }

    let storedSentAt = 0;
    try {
      storedSentAt = Number(window.localStorage.getItem(LAST_SENT_KEY)) || 0;
    } catch (storageError) {
      // Storage blocked: the in-memory timestamp still applies.
    }
    const now = Date.now();

    if (now - openedAt.current < MIN_FILL_MS || now - Math.max(storedSentAt, lastSentAt.current) < COOLDOWN_MS) {
      setErrorMsg('Please wait a moment before sending.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      const mailResponse = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message: messageText,
          _subject: `[Portfolio] Message from ${name}`,
          _replyto: email,
          _template: 'table',
          _url: 'https://rofiqulislamrimon.web.app/contact',
        }),
      });

      const responseText = await mailResponse.text();
      let mailResult = null;

      try {
        mailResult = responseText ? JSON.parse(responseText) : null;
      } catch (parseError) {
        // Keep the HTTP status as the useful diagnostic when the response is not JSON.
      }

      const isSuccessful = mailResponse.ok
        && mailResult
        && String(mailResult.success).toLowerCase() === 'true';

      if (!isSuccessful) {
        throw new Error(getFormSubmitError(mailResult, mailResponse.status));
      }

      lastSentAt.current = Date.now();
      try {
        window.localStorage.setItem(LAST_SENT_KEY, String(lastSentAt.current));
      } catch (storageError) {
        // Not critical.
      }
      setStatus('sent');
      form.reset();
    } catch (submitError) {
      console.error('Contact form email failed:', submitError);

      const isNetworkError = submitError instanceof TypeError;
      setErrorMsg(
        isNetworkError
          ? 'Network error: could not connect to the email service. Check your connection and try again, or email directly.'
          : (submitError.message || 'An unexpected error occurred. Please try again or email directly.')
      );
      setStatus('error');
    }
  }

  return (
    <section id="contact">
      <div className="container contact-inner">
        <div className="section-head" data-reveal style={{ marginBottom: '40px', maxWidth: '600px' }}>
          <Heading>Get In Touch</Heading>
          <p>Have a project in mind or want to explore an integration? Let's talk.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="contact-email">
            {CONTACT_EMAIL}
          </a>
        </div>

        <form
          className="contact-form card"
          onSubmit={handleSubmit}
          data-reveal
          style={{ width: '100%', maxWidth: '500px', textAlign: 'left' }}
        >
          <input type="text" name="company" className="hp-field" tabIndex="-1" autoComplete="off" aria-hidden="true" />
          <label>Name<input type="text" name="name" required maxLength={120} /></label>
          <label>Email<input type="email" name="email" required maxLength={254} /></label>
          <label>Message<textarea name="message" rows="5" required maxLength={5000} /></label>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Your name, email and message are delivered by email through FormSubmit, a third-party service.
          </p>
          <button type="submit" className="btn btn-solid" disabled={status === 'sending'} style={{ width: '100%', marginTop: '16px' }}>
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>
          {status === 'sent' && (
            <p className="form-status form-status-ok" style={{ textAlign: 'center', marginTop: '16px' }}>
              Message sent successfully. I'll get back to you soon.
            </p>
          )}
          {status === 'error' && (
            <p className="form-status form-status-error" role="alert" aria-live="polite" style={{ textAlign: 'center', marginTop: '16px' }}>
              {errorMsg}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
