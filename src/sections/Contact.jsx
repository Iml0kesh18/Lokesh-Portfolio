import { useState } from 'react';
import { personalInfo } from '../data';
import TiltCard from '../TiltCard';

export default function Contact() {
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      setFeedback('Please fill out all fields before sending.');
      return;
    }

    setFeedback('Message sent successfully! I will get back to you soon.');
    form.reset();
  };

  return (
    <section className="section contact" id="contact">
      <div className="container section-header reveal">
        <span className="section-tag">Contact</span>
        <h2>Get In Touch</h2>
        <p>Reach out for collaboration, internships, or project discussion.</p>
      </div>
      <div className="container contact-grid">
        <TiltCard className="glass-card contact-info reveal" maxTilt={5}>
          <h3>Contact Details</h3>
          <p>Email: <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></p>
          <p>LinkedIn: <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/lokesh</a></p>
          <p>GitHub: <a href={personalInfo.github} target="_blank" rel="noreferrer">github.com/lokesh</a></p>
          <div className="contact-badge">Let's build something strong and polished together.</div>
        </TiltCard>
        <TiltCard className="glass-card contact-form reveal" maxTilt={4}>
          <form onSubmit={handleSubmit} noValidate>
            <div className="field-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" placeholder="Lokesh Patil" required />
            </div>
            <div className="field-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" placeholder="lokeshpatil5527@gmail.com" required />
            </div>
            <div className="field-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" name="subject" placeholder="Subject" required />
            </div>
            <div className="field-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" placeholder="Your Message" required />
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
            <p className="form-feedback">{feedback}</p>
          </form>
        </TiltCard>
      </div>
    </section>
  );
}
