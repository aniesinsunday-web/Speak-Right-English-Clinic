import { SITE_INFO } from '../data/siteData'
import VoiceNotePlayer from '../components/VoiceNotePlayer'
import { ArrowRightIcon } from '../components/Icons'

function renderHighlightedExample(sentence, targetWord) {
  const regex = new RegExp(`(${targetWord})`, 'i')
  const parts = sentence.split(regex)
  return parts.map((part, index) =>
    part.toLowerCase() === targetWord.toLowerCase() ? (
      <span key={index} className="highlight-word">
        {part}
      </span>
    ) : (
      <span key={index}>{part}</span>
    ),
  )
}

export default function WordOfTheDayPage({
  words,
  selectedWord,
  onSelectDay,
  onNavigate,
}) {
  return (
    <div className="page-section">
      {/* Day Switcher */}
      <div className="day-switcher" role="tablist" aria-label="Choose Word of the Day">
        {words.map((item) => {
          const isActive = item.id === selectedWord.id
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`day-pill ${isActive ? 'active' : ''}`}
              onClick={() => onSelectDay(item.id)}
            >
              <span className="day-pill-num">Day {item.dayNumber}</span>
              <span>{item.word}</span>
            </button>
          )
        })}
      </div>

      <section className="card word-hero-card" aria-labelledby="wotd-heading">
        <div className="word-meta-row">
          <span className="eyebrow eyebrow-gold">{selectedWord.dayLabel}</span>
          <span className="pos-badge">{selectedWord.partOfSpeech}</span>
        </div>

        <div className="word-display">
          <h1 id="wotd-heading" className="word-title">
            {selectedWord.word}
          </h1>
          <div className="word-phonetics">
            <span>{selectedWord.phonetic}</span>
            <span aria-hidden="true">·</span>
            <span className="syllables">{selectedWord.syllables}</span>
          </div>
        </div>

        {/* Voice Note Audio Player */}
        <VoiceNotePlayer
          key={selectedWord.id}
          audioUrl={selectedWord.audioUrl}
          transcript={selectedWord.voiceTranscript}
          speakerName={SITE_INFO.author}
        />

        {/* Meaning */}
        <div className="definition-block">
          <span className="block-label">Meaning</span>
          <p className="meaning-text">{selectedWord.meaning}</p>
        </div>

        {/* Example Sentence */}
        <div className="definition-block">
          <span className="block-label">Example Sentence</span>
          <blockquote className="example-quote">
            “{renderHighlightedExample(selectedWord.example, selectedWord.word)}”
          </blockquote>
        </div>

        {/* Practical Tip */}
        <div className="card-soft" style={{ padding: '16px 18px' }}>
          <span className="block-label">Clinic Usage Tip</span>
          <p style={{ marginTop: '4px', fontSize: '14.5px', color: 'var(--ink-muted)' }}>
            {selectedWord.usageTip}
          </p>
        </div>

        {/* Synonyms & Antonyms */}
        <div className="word-extras">
          <div>
            <span className="block-label">Similar Words (Synonyms)</span>
            <div className="chip-group">
              {selectedWord.synonyms.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="block-label">Opposite Words (Antonyms)</span>
            <div className="chip-group">
              {selectedWord.antonyms.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="btn-row" style={{ paddingTop: '6px' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate('practice')}
          >
            Try Using “{selectedWord.word}” in a Sentence
            <ArrowRightIcon />
          </button>
        </div>
      </section>
    </div>
  )
}
