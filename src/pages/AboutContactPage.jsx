import { useState } from 'react'
import { CLINIC_TOOLS, SITE_INFO } from '../data/siteData'

export default function AboutContactPage() {
  const [senderName, setSenderName] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const handleSendNote = (event) => {
    event.preventDefault()
    if (!message.trim()) return
    setSent(true)
    setSenderName('')
    setMessage('')
  }

  return (
    <div className="page-section">
      {/* Creator & Assignment Overview */}
      <section className="card profile-card" aria-labelledby="about-heading">
        <span className="eyebrow">About the Creator</span>

        <div className="profile-header">
          <div className="avatar-monogram" aria-hidden="true">
            FP
          </div>
          <div>
            <h1 id="about-heading" className="section-title">
              {SITE_INFO.author}
            </h1>
            <p className="profile-role">Founder, {SITE_INFO.brandName}</p>
          </div>
        </div>

        <p style={{ color: 'var(--ink-muted)', fontSize: '15.5px' }}>
          Hello! I am <strong>{SITE_INFO.author}</strong>. I created{' '}
          <strong>{SITE_INFO.brandName}</strong> as part of my{' '}
          <strong>{SITE_INFO.course}</strong> for my lecturer,{' '}
          <strong>{SITE_INFO.lecturer}</strong>.
        </p>

        <p style={{ color: 'var(--ink-muted)', fontSize: '15.5px' }}>
          Too many bright students struggle with English simply because lessons focus on
          copying notes instead of practicing real communication. SpeakRight English
          Clinic bridges that gap with a practical 30-day routine—using{' '}
          <strong>WhatsApp</strong>, <strong>CapCut</strong>, and{' '}
          <strong>Google Forms</strong>—so students build confidence in speaking,
          pronunciation, comprehension, and writing every single day.
        </p>

        <div className="info-grid">
          <div className="info-tile">
            <div className="info-tile-label">Project</div>
            <div className="info-tile-value">{SITE_INFO.brandName}</div>
          </div>
          <div className="info-tile">
            <div className="info-tile-label">Created By</div>
            <div className="info-tile-value">{SITE_INFO.author}</div>
          </div>
          <div className="info-tile">
            <div className="info-tile-label">Submitted To</div>
            <div className="info-tile-value">{SITE_INFO.lecturer}</div>
          </div>
        </div>
      </section>

      {/* The 3-Tool Approach Summary */}
      <section className="card" aria-labelledby="clinic-channels-heading">
        <div className="section-header">
          <span className="eyebrow eyebrow-gold">Our 3-Tool Clinic System</span>
          <h2 id="clinic-channels-heading" className="section-title">
            Built for Everyday Phones
          </h2>
          <p className="section-lead">
            Everything runs smoothly on a mobile phone—no heavy downloads or complicated
            logins required.
          </p>
        </div>

        <div className="submissions-list">
          {CLINIC_TOOLS.map((tool) => (
            <div key={tool.id} className="submission-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                <strong>{tool.name}</strong>
                <span className="pos-badge">{tool.skill}</span>
              </div>
              <p style={{ fontSize: '14.5px', color: 'var(--ink-muted)' }}>
                {tool.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact / Feedback Form */}
      <section className="card" aria-labelledby="contact-heading">
        <div className="section-header">
          <span className="eyebrow">Contact &amp; Feedback</span>
          <h2 id="contact-heading" className="section-title">
            Send a Message to Favour
          </h2>
          <p className="section-lead">
            Have feedback on this English Unit project, or want to join the next 30-day
            SpeakRight cohort? Leave a quick note below.
          </p>
        </div>

        <form className="form-stack" onSubmit={handleSendNote}>
          <div className="field">
            <label htmlFor="contact-name">Your Name</label>
            <input
              id="contact-name"
              type="text"
              className="input"
              placeholder="e.g. Miss Victoria"
              value={senderName}
              onChange={(e) => {
                setSenderName(e.target.value)
                if (sent) setSent(false)
              }}
              maxLength={60}
            />
          </div>

          <div className="field">
            <label htmlFor="contact-message">Message or Feedback</label>
            <textarea
              id="contact-message"
              className="textarea"
              placeholder="Write your message, question, or feedback here..."
              value={message}
              onChange={(e) => {
                setMessage(e.target.value)
                if (sent) setSent(false)
              }}
              required
              maxLength={400}
            />
          </div>

          <div className="btn-row">
            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
          </div>

          {sent && (
            <div className="feedback-banner success" role="status">
              <strong>Thank you! Your message has been received.</strong>
              <span>
                Favour Peter Inyang appreciates your note and feedback on SpeakRight
                English Clinic.
              </span>
            </div>
          )}
        </form>
      </section>
    </div>
  )
}
