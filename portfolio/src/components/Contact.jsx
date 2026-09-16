import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef(null);
  const [status, setStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_zdvc0lj', 'template_p5ll57u', form.current, 'z2plQ7sdZ1xzUTGpN')
      .then(
        () => {
          setStatus('ok');
          form.current.reset();
        },
        (error) => {
          setStatus('err');
          console.log(error.text);
        }
      );
  };

  return (
    <section id="contact" className="block">
      <div className="section-heading">Contact</div>
      <div className="contact-list">
        <span><i className="bi bi-geo-alt"></i> Addis Ababa, Ethiopia</span>
        <a href="mailto:mosesteshome@gmail.com"><i className="bi bi-envelope"></i> mosesteshome@gmail.com</a>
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
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
};

export default Contact;
