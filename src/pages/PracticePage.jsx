import { useEffect, useState } from 'react'

function getStorageKey(wordId) {
  return `speakright_practice_sentences_${wordId}_v1`
}

function loadSavedSentences(wordItem) {
  try {
    const raw = localStorage.getItem(getStorageKey(wordItem.id))
    if (!raw) return wordItem.initialPracticeSentences
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.length > 0) return parsed
  } catch {
    // Ignore storage read errors on private browsing modes
  }
  return wordItem.initialPracticeSentences
}

function evaluateSentence(text, wordItem) {
  const trimmed = text.trim()
  const lowerWord = wordItem.word.toLowerCase()

  if (!trimmed) {
    return {
      ok: false,
      title: 'Please write a sentence first.',
      message: `Try writing one short sentence that uses the word "${lowerWord}".`,
    }
  }

  const wordRegex = new RegExp(wordItem.matchPattern, 'i')
  if (!wordRegex.test(trimmed)) {
    return {
      ok: false,
      title: `Almost there — include the word "${lowerWord}".`,
      message: `Your sentence does not contain "${lowerWord}" yet. Example: "${wordItem.example}"`,
    }
  }

  const wordCount = trimmed.split(/\s+/).length
  if (wordCount < 4) {
    return {
      ok: false,
      title: 'Add a little more context.',
      message: `Great start! Expand your sentence slightly so it clearly shows the meaning of "${lowerWord}".`,
    }
  }

  const tips = []
  if (!/^[A-Z]/.test(trimmed)) {
    tips.push('start with a capital letter')
  }
  if (!/[.!?]$/.test(trimmed)) {
    tips.push('end with a full stop (.)')
  }

  if (tips.length > 0) {
    return {
      ok: true,
      title: 'Well done! Sentence saved to the Practice Board.',
      message: `You used "${lowerWord}" in context! Quick writing tip for next time: remember to ${tips.join(' and ')}.`,
    }
  }

  return {
    ok: true,
    title: 'Excellent sentence!',
    message: `Clear grammar, proper punctuation, and great use of "${lowerWord}". Daily writing like this builds real fluency!`,
  }
}

function highlightTarget(sentence, matchPattern) {
  const regex = new RegExp(`(${matchPattern})`, 'gi')
  const testRegex = new RegExp(`^(?:${matchPattern})$`, 'i')
  const parts = sentence.split(regex)
  return parts.map((part, i) =>
    part && testRegex.test(part) ? (
      <span key={i} className="highlight-word">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  )
}

function WordPracticeStudio({ selectedWord, onNavigate }) {
  const [name, setName] = useState('')
  const [sentence, setSentence] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [submissions, setSubmissions] = useState(() => loadSavedSentences(selectedWord))
  const [selectedQuizOption, setSelectedQuizOption] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(getStorageKey(selectedWord.id), JSON.stringify(submissions))
    } catch {
      // Ignore storage write errors
    }
  }, [selectedWord.id, submissions])

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = evaluateSentence(sentence, selectedWord)
    setFeedback(result)

    if (result.ok) {
      const cleaned = sentence.trim()
      const newEntry = {
        id: `user-${Date.now()}`,
        author: name.trim() || 'Guest Learner',
        role: `Day ${selectedWord.dayNumber} Practice`,
        sentence: cleaned,
        dateLabel: 'Just now',
      }
      setSubmissions((prev) => [newEntry, ...prev])
      setSentence('')
    }
  }

  const handleUseStarter = (starter) => {
    setSentence(starter.replace(/\.\.\.$/, ' '))
    setFeedback(null)
  }

  const activeOption = selectedWord.quickQuiz.options.find(
    (opt) => opt.id === selectedQuizOption,
  )

  return (
    <>
      {/* Quick Word Reminder */}
      <div className="word-reminder-bar">
        <div>
          <strong>
            Day {selectedWord.dayNumber}: {selectedWord.word}
          </strong>{' '}
          <span>— {selectedWord.meaning}</span>
        </div>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => onNavigate('word')}
        >
          Replay Audio
        </button>
      </div>

      {/* Sentence Writing Practice Card */}
      <section className="card" aria-labelledby="practice-heading">
        <div className="section-header">
          <span className="eyebrow">Daily Writing Practice</span>
          <h1 id="practice-heading" className="section-title">
            Use “{selectedWord.word}” in a Sentence
          </h1>
          <p className="section-lead">
            The fastest way to remember a new English word is to use it yourself. Write a
            sentence below and check your usage instantly.
          </p>
        </div>

        <form className="form-stack" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="learner-name">Your Name (optional)</label>
            <input
              id="learner-name"
              type="text"
              className="input"
              placeholder="e.g. Miss Victoria or Amina"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={60}
            />
          </div>

          <div className="field">
            <label htmlFor="practice-sentence">Your Sentence</label>
            <textarea
              id="practice-sentence"
              className="textarea"
              placeholder={`Write a sentence using "${selectedWord.word.toLowerCase()}"...`}
              value={sentence}
              onChange={(e) => setSentence(e.target.value)}
              maxLength={280}
            />
          </div>

          <div>
            <span className="block-label">Need a sentence starter? Tap one:</span>
            <div className="chip-group">
              {selectedWord.starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="chip-btn"
                  onClick={() => handleUseStarter(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="btn-row" style={{ marginTop: '4px' }}>
            <button type="submit" className="btn btn-primary">
              Check &amp; Submit Sentence
            </button>
          </div>

          {feedback && (
            <div
              className={`feedback-banner ${feedback.ok ? 'success' : 'warn'}`}
              role="status"
              aria-live="polite"
            >
              <strong>{feedback.title}</strong>
              <span>{feedback.message}</span>
            </div>
          )}
        </form>
      </section>

      {/* Quick 1-Tap Comprehension Check */}
      <section className="card" aria-labelledby="quiz-heading">
        <div className="section-header" style={{ marginBottom: '6px' }}>
          <span className="eyebrow eyebrow-gold">Quick Comprehension Check</span>
          <h2 id="quiz-heading" className="section-title">
            {selectedWord.quickQuiz.question}
          </h2>
        </div>

        <div className="quiz-options">
          {selectedWord.quickQuiz.options.map((option) => {
            const isSelected = selectedQuizOption === option.id
            let statusClass = ''
            if (isSelected) {
              statusClass = option.isCorrect ? 'correct' : 'incorrect'
            }
            return (
              <button
                key={option.id}
                type="button"
                className={`quiz-option ${statusClass}`}
                onClick={() => setSelectedQuizOption(option.id)}
              >
                {option.text}
              </button>
            )
          })}
        </div>

        {activeOption && (
          <div
            className={`feedback-banner ${activeOption.isCorrect ? 'success' : 'warn'}`}
            style={{ marginTop: '14px' }}
            role="status"
          >
            <span>{activeOption.explanation}</span>
          </div>
        )}
      </section>

      {/* Practice Board */}
      <section className="card" aria-labelledby="board-heading">
        <div className="section-header">
          <span className="eyebrow">Practice Board</span>
          <h2 id="board-heading" className="section-title">
            Recent Sentences for “{selectedWord.word}” ({submissions.length})
          </h2>
        </div>

        <div className="submissions-list">
          {submissions.map((item) => (
            <article key={item.id} className="submission-item">
              <p className="submission-sentence">
                “{highlightTarget(item.sentence, selectedWord.matchPattern)}”
              </p>
              <div className="submission-meta">
                <span>
                  <strong>{item.author}</strong> · {item.role}
                </span>
                <span>{item.dateLabel}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default function PracticePage({
  words,
  selectedWord,
  onSelectDay,
  onNavigate,
}) {
  return (
    <div className="page-section">
      {/* Day Switcher */}
      <div className="day-switcher" role="tablist" aria-label="Choose word to practice">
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

      <WordPracticeStudio
        key={selectedWord.id}
        selectedWord={selectedWord}
        onNavigate={onNavigate}
      />
    </div>
  )
}
