import { useEffect, useRef, useState } from 'react'
import { PauseIcon, PlayIcon, VolumeIcon } from './Icons'

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export default function VoiceNotePlayer({ audioUrl, transcript, speakerName }) {
  const audioRef = useRef(null)
  const speechTimerRef = useRef(null)

  const encodedAudioUrl = audioUrl ? encodeURI(audioUrl) : null

  const [useSpeechFallback, setUseSpeechFallback] = useState(!audioUrl)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [showTranscript, setShowTranscript] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    return () => {
      if (speechTimerRef.current) clearInterval(speechTimerRef.current)
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const syncDuration = (audioEl) => {
    if (audioEl && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
      setDuration(audioEl.duration)
    }
  }

  const stopSpeechFallback = () => {
    if (speechTimerRef.current) {
      clearInterval(speechTimerRef.current)
      speechTimerRef.current = null
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    setIsPlaying(false)
  }

  const startSpeechFallback = (rateOverride) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setStatusMessage(
        'This browser cannot play the voice note format. Please read the transcript below.',
      )
      setShowTranscript(true)
      return
    }

    window.speechSynthesis.cancel()
    if (speechTimerRef.current) clearInterval(speechTimerRef.current)

    const rate = rateOverride ?? playbackRate
    const estimatedSeconds = Math.round(18 / rate)
    setDuration(estimatedSeconds)
    setCurrentTime(0)

    const utterance = new SpeechSynthesisUtterance(transcript)
    utterance.lang = 'en-GB'
    utterance.rate = rate
    utterance.pitch = 1

    const voices = window.speechSynthesis.getVoices()
    const preferredVoice =
      voices.find(
        (v) =>
          /en-GB|en-NG|en-US/i.test(v.lang) &&
          /female|google|samantha|libby|sonia|zira/i.test(v.name),
      ) || voices.find((v) => v.lang.toLowerCase().startsWith('en'))
    if (preferredVoice) utterance.voice = preferredVoice

    const startedAt = Date.now()

    utterance.onstart = () => {
      setIsPlaying(true)
      speechTimerRef.current = setInterval(() => {
        const elapsed = (Date.now() - startedAt) / 1000
        setCurrentTime(Math.min(elapsed, estimatedSeconds))
      }, 150)
    }

    utterance.onend = () => {
      if (speechTimerRef.current) {
        clearInterval(speechTimerRef.current)
        speechTimerRef.current = null
      }
      setIsPlaying(false)
      setCurrentTime(estimatedSeconds)
    }

    utterance.onerror = () => {
      if (speechTimerRef.current) {
        clearInterval(speechTimerRef.current)
        speechTimerRef.current = null
      }
      setIsPlaying(false)
    }

    window.speechSynthesis.speak(utterance)
  }

  const handleTogglePlay = () => {
    if (!useSpeechFallback && audioRef.current) {
      const audio = audioRef.current
      if (isPlaying) {
        audio.pause()
        setIsPlaying(false)
      } else {
        setStatusMessage('')
        audio.playbackRate = playbackRate
        const playPromise = audio.play()
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              syncDuration(audio)
              setIsPlaying(true)
            })
            .catch(() => {
              setUseSpeechFallback(true)
              startSpeechFallback()
            })
        } else {
          setIsPlaying(true)
        }
      }
      return
    }

    if (isPlaying) {
      stopSpeechFallback()
      setCurrentTime(0)
    } else {
      startSpeechFallback()
    }
  }

  const handleToggleSpeed = () => {
    const nextRate = playbackRate === 1 ? 0.85 : 1
    setPlaybackRate(nextRate)
    if (!useSpeechFallback && audioRef.current) {
      audioRef.current.playbackRate = nextRate
    } else if (isPlaying) {
      startSpeechFallback(nextRate)
    }
  }

  const handleSeek = (event) => {
    if (useSpeechFallback || !audioRef.current || !duration) return
    const rect = event.currentTarget.getBoundingClientRect()
    const clientX =
      event.touches && event.touches.length > 0
        ? event.touches[0].clientX
        : event.clientX
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    const newTime = ratio * duration
    audioRef.current.currentTime = newTime
    setCurrentTime(newTime)
  }

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  return (
    <div className="voice-player" aria-label="Pronunciation and explanation audio player">
      {!useSpeechFallback && encodedAudioUrl && (
        <audio
          ref={audioRef}
          src={encodedAudioUrl}
          preload="metadata"
          playsInline
          onLoadedMetadata={(e) => syncDuration(e.currentTarget)}
          onDurationChange={(e) => syncDuration(e.currentTarget)}
          onTimeUpdate={(e) => {
            syncDuration(e.currentTarget)
            setCurrentTime(e.currentTarget.currentTime)
          }}
          onEnded={() => setIsPlaying(false)}
          onPause={() => setIsPlaying(false)}
          onPlay={() => setIsPlaying(true)}
          onError={() => {
            setIsPlaying(false)
            setUseSpeechFallback(true)
          }}
        />
      )}

      <div className="voice-player-top">
        <button
          type="button"
          className="play-circle"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'Pause voice note' : 'Play voice note'}
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>

        <div className="voice-info">
          <div className="voice-header">
            <span className="voice-title">Voice Note · {speakerName}</span>
            <button
              type="button"
              className="speed-btn"
              onClick={handleToggleSpeed}
              aria-label={`Change playback speed, currently ${playbackRate}x`}
            >
              {playbackRate === 1 ? '1x Normal' : '0.85x Slow'}
            </button>
          </div>

          <div
            className="progress-hit-area"
            onClick={handleSeek}
            onTouchStart={handleSeek}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progressPercent)}
            aria-label="Audio playback progress"
          >
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>

          <div className="voice-footer">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <VolumeIcon />
              {isPlaying ? 'Playing voice note…' : 'Tap Play to listen'}
            </span>
            <span>
              {formatTime(currentTime)}
              {duration > 0 ? ` / ${formatTime(duration)}` : ''}
            </span>
          </div>
        </div>
      </div>

      {statusMessage && (
        <p style={{ fontSize: '13px', color: 'var(--warn-text)' }}>{statusMessage}</p>
      )}

      <button
        type="button"
        className="transcript-toggle"
        onClick={() => setShowTranscript((prev) => !prev)}
      >
        {showTranscript ? 'Hide voice note transcript' : 'Read voice note transcript'}
      </button>

      {showTranscript && (
        <div className="transcript-box">
          <strong>Transcript:</strong> “{transcript}”
        </div>
      )}
    </div>
  )
}
