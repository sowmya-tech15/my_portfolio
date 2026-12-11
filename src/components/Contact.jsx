import React from 'react';
import { profile } from '../data/resume';

export default function Contact() {
  return (
    <section id="contact" className="section center">
      <h2><span className="grad">Let’s connect</span></h2>
      <p className="sub">Open to full-stack roles and technical mentoring.</p>
      <div className="btns mid">
        <a className="btn" href={`mailto:${profile.email}`}>{profile.email}</a>
        <a className="btn ghost" href={profile.phoneLink}>{profile.phone}</a>
      </div>
      <p className="sub">{profile.location}</p>
      <p className="foot">© 2026 {profile.name}</p>
    </section>
  );
}
