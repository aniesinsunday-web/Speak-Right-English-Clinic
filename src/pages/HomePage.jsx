import {
  CLINIC_TOOLS,
  PROBLEM_POINTS,
  SITE_INFO,
  SOLUTION_POINTS,
} from '../data/siteData'
import { ArrowRightIcon, ClipboardIcon, MicIcon, VideoIcon } from '../components/Icons'

const TOOL_ICONS = {
  whatsapp: MicIcon,
  capcut: VideoIcon,
  forms: ClipboardIcon,
}

export default function HomePage({ words, selectedWord, onSelectDay, onNavigate }) {
  const openWordDay = (dayId) => {
    onSelectDay(dayId)
    onNavigate('word')
  }

  return (
    <div className="page-section">
      {/* Hero Banner */}
      <section className="card hero-card" aria-labelledby="hero-heading">
        <div className="hero-content">
          <span className="hero-badge">30-Day Daily English Practice</span>
          <h1 id="hero-heading" className="hero-title">
            {SITE_INFO.brandName}
          </h1>
          <p className="hero-tagline">
            {SITE_INFO.brandName} — {SITE_INFO.tagline}
          </p>
          <div className="hero-author">
            <span>
              By <strong>{SITE_INFO.author}</strong> · {SITE_INFO.course}
            </span>
          </div>

          <div className="btn-row" style={{ marginTop: '6px' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('word')}
            >
              Word of the Day: {selectedWord.word}
              <ArrowRightIcon />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('practice')}
            >
              Practice a Sentence
            </button>
          </div>
        </div>
      </section>

      {/* Problem vs. Practical Solution */}
      <section className="card" aria-labelledby="mission-heading">
        <div className="section-header">
          <span className="eyebrow">Why SpeakRight Exists</span>
          <h2 id="mission-heading" className="section-title">
            Students don’t fail English because they are dull.
          </h2>
          <p className="section-lead">
            They struggle because they are taught mainly by copying notes instead of
            practicing real speaking, listening, and writing. SpeakRight turns everyday
            phone tools into a simple, practical daily clinic.
          </p>
        </div>

        <div className="split-grid">
          <div className="comparison-box">
            <div className="comparison-label">The Common Challenge</div>
            <ul className="clean-list">
              {PROBLEM_POINTS.map((point) => (
                <li key={point}>
                  <span className="list-dot" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="comparison-box solution">
            <div className="comparison-label">The SpeakRight Clinic Way</div>
            <ul className="clean-list">
              {SOLUTION_POINTS.map((point) => (
                <li key={point}>
                  <span className="list-dot" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3-Tool System */}
      <section aria-labelledby="method-heading">
        <div className="section-header">
          <span className="eyebrow">Simple Everyday Tools</span>
          <h2 id="method-heading" className="section-title">
            How the 30-Day Clinic Works
          </h2>
          <p className="section-lead">
            No complicated apps to download. Students learn right where they already are,
            combining three practical tools every day.
          </p>
        </div>

        <div className="tools-grid">
          {CLINIC_TOOLS.map((tool) => {
            const Icon = TOOL_ICONS[tool.id]
            return (
              <article key={tool.id} className="tool-card">
                <div className="tool-icon">
                  <Icon />
                </div>
                <div>
                  <div className="block-label" style={{ marginBottom: '4px' }}>
                    {tool.skill}
                  </div>
                  <h3>{tool.name}</h3>
                </div>
                <p>{tool.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      {/* Featured Words of the Day Teaser */}
      <section className="word-teaser" aria-labelledby="teaser-heading">
        <div>
          <span className="eyebrow eyebrow-gold">Words of the Day · Days 1–3</span>
          <h2 id="teaser-heading" className="word-teaser-word">
            Explore Daily Words
          </h2>
          <p style={{ color: 'var(--ink-muted)', marginTop: '4px', maxWidth: '46ch' }}>
            Tap any day to hear pronunciation, read the meaning, and practice using the
            word in a sentence.
          </p>
          <div className="chip-group" style={{ marginTop: '12px' }}>
            {words.map((item) => (
              <button
                key={item.id}
                type="button"
                className="chip-btn"
                onClick={() => openWordDay(item.id)}
              >
                <strong>Day {item.dayNumber}:</strong> {item.word}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onNavigate('word')}
        >
          Listen &amp; Learn
          <ArrowRightIcon />
        </button>
      </section>
    </div>
  )
}
