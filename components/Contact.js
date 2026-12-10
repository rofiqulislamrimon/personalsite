'use client';

import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import socials from './socials';
import SocialIcon from './SocialIcon';

export default function Contact({ isPage = false }) {
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const Heading = isPage ? 'h1' : 'h2';

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: silently accept bot submissions without writing to Firestore.
    if (data.get('company')) {
      setStatus('sent');
      form.reset();
      return;
    }

    if (!db) {
      setErrorMsg('The contact service is not configured yet. Please email directly.');
      setStatus('error');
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
      await addDoc(collection(db, 'contactMessages'), {
        name,
        email,
        message: messageText,
        createdAt: serverTimestamp(),
      });

      setStatus('sent');
      form.reset();
    } catch (submitError) {
      setErrorMsg('Could not submit your message. Please email directly.');
      setStatus('error');
    }
  }

  return (
    <section id="contact">
      <div className="container contact-inner">
        <div className="section-head" data-reveal style={{ marginBottom: '40px', maxWidth: '600px' }}>
          <Heading>Get In Touch</Heading>
          <p>Have a project in mind or want to explore an integration? Let's talk.</p>
          <a href="mailto:mdrofiqulislam01516@gmail.com" className="contact-email">
            mdrofiqulislam01516@gmail.com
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
              Message received. I'll get back to you soon.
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
