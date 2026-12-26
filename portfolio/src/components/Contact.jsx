import React, { useRef, useState } from 'react';

// FormSubmit (formsubmit.co) relays the form to this inbox — no account or key.
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/mosesteshomework@gmail.com';

const Contact = () => {
  const form = useRef(null);
  const [status, setStatus] = useState(null);

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const data = new FormData(form.current);
    data.append('_subject', `Portfolio: ${data.get('subject')}`);
    data.append('_template', 'table');
    data.append('_captcha', 'false');

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      const json = await res.json();
      if (String(json.success) !== 'true') throw new Error(json.message);
      setStatus('ok');
      form.current.reset();
    } catch (error) {
      setStatus('err');
      console.log(error.message);
    }
  };

  return (
    <section id="contact" className="block">
      <div className="section-heading">Contact</div>
      <div className="contact-list">
        <span><i className="bi bi-geo-alt"></i> Addis Ababa, Ethiopia</span>
        <a href="mailto:mosesteshomework@gmail.com"><i className="bi bi-envelope"></i> mosesteshomework@gmail.com</a>
        <a href="https://www.linkedin.com/in/moses-teshome/" target="_blank" rel="noopener noreferrer">
          <i className="bi bi-linkedin"></i> linkedin.com/in/moses-teshome
        </a>
        <a href="https://github.com/Mosesteshome" target="_blank" rel="noopener noreferrer">
          <i className="bi bi-github"></i> github.com/Mosesteshome
        </a>
      </div>
      <form ref={form} onSubmit={sendEmail} className="contact-form">
        {status === 'ok' && <div className="form-status ok">Message sent successfully.</div>}
        {status === 'err' && <div className="form-status err">Failed to send. Please try again.</div>}
        {/* Honeypot: hidden from people, filled in by spam bots */}
        <input type="text" name="_honey" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />
        <div>
          <label htmlFor="name-field">Name</label>
          <input type="text" name="name" id="name-field" required />
        </div>
        <div>
          <label htmlFor="email-field">Email</label>
          <input type="email" name="email" id="email-field" required />
        </div>
        <div>
          <label htmlFor="subject-field">Subject</label>
          <input type="text" name="subject" id="subject-field" required />
        </div>
        <div>
          <label htmlFor="message-field">Message</label>
          <textarea name="message" id="message-field" rows="4" required></textarea>
        </div>
        <button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send Message'}
        </button>
      </form>
    </section>
  );
};

export default Contact;
