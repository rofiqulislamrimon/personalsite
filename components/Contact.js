'use client';

import { useState } from 'react';
import socials from './socials';
import SocialIcon from './SocialIcon';

const CONTACT_EMAIL = 'mdrofiqulislam01516@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

export default function Contact({ isPage = false }) {
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const Heading = isPage ? 'h1' : 'h2';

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

    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const messageText = String(data.get('message') || '').trim();

    if (!name || !email || !messageText) {
      setErrorMsg('Please complete all fields.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      // Send the form directly to the owner's Gmail through FormSubmit.
      // No Firestore write or Firebase backend is used.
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
          _subject: `New portfolio contact message from ${name}`,
          _replyto: email,
          _template: 'table',
          _url: 'https://rofiqulislamrimon.web.app/contact',
        }),
      });

      const mailResult = await mailResponse.json();

      // FormSubmit's AJAX endpoint returns success as the string "true".
      // Accept both string and boolean responses while rejecting "false".
      const isSuccessful = String(mailResult.success).toLowerCase() === 'true';

      if (!mailResponse.ok || !isSuccessful) {
        throw new Error(mailResult.message || 'Email notification could not be sent.');
      }

      setStatus('sent');
      form.reset();
    } catch (submitError) {
      console.error('Contact form email failed:', submitError);
      setErrorMsg('Could not send your message. Please try again or email directly.');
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
          <button type="submit" className="btn btn-solid" disabled={status === 'sending'} style={{ width: '100%', marginTop: '16px' }}>
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>
          {status === 'sent' && (
            <p className="form-status form-status-ok" style={{ textAlign: 'center', marginTop: '16px' }}>
              Message sent successfully. I'll get back to you soon.
            </p>
          )}
          {status === 'error' && (
            <p className="form-status form-status-error" style={{ textAlign: 'center', marginTop: '16px' }}>{errorMsg}</p>
          )}
        </form>

        <div className="contact-socials" data-reveal aria-label="Social profiles">
          {socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="social-link social-icon-link" aria-label={social.label} title={social.label}>
              <SocialIcon name={social.icon} size={21} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
