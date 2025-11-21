'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [text, setText] = useState('')
  const [voice, setVoice] = useState('')
  const [rate, setRate] = useState(1)
  const [pitch, setPitch] = useState(1)
  const [volume, setVolume] = useState(1)
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices()
        setVoices(availableVoices)
        if (availableVoices.length > 0 && !voice) {
          setVoice(availableVoices[0].name)
        }
      }

      loadVoices()
      window.speechSynthesis.onvoiceschanged = loadVoices
    } else {
      setError('Text-to-Speech is not supported in your browser')
    }
  }, [voice])

  const handleSpeak = () => {
    if (!text.trim()) {
      setError('Please enter some text')
      return
    }

    setError('')
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    const selectedVoice = voices.find(v => v.name === voice)

    if (selectedVoice) {
      utterance.voice = selectedVoice
    }

    utterance.rate = rate
    utterance.pitch = pitch
    utterance.volume = volume

    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = (e) => {
      setIsSpeaking(false)
      setError(`Error: ${e.error}`)
    }

    window.speechSynthesis.speak(utterance)
  }

  const handleStop = () => {
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }

  return (
    <div className="container">
      <h1 className="title">🎤 Text to Speech</h1>
      <p className="subtitle">Convert your text to speech with customizable voice options</p>

      <div className="form-group">
        <label htmlFor="text">Enter Text:</label>
        <textarea
          id="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here..."
        />
      </div>

      <div className="settings">
        <div className="form-group">
          <label htmlFor="voice">Voice:</label>
          <select
            id="voice"
            value={voice}
            onChange={(e) => setVoice(e.target.value)}
          >
            {voices.map((v) => (
              <option key={v.name} value={v.name}>
                {v.name} ({v.lang})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="slider-group">
        <div className="slider-label">
          <label htmlFor="rate">Speed:</label>
          <span className="slider-value">{rate.toFixed(1)}x</span>
        </div>
        <input
          type="range"
          id="rate"
          min="0.5"
          max="2"
          step="0.1"
          value={rate}
          onChange={(e) => setRate(parseFloat(e.target.value))}
        />
      </div>

      <div className="slider-group">
        <div className="slider-label">
          <label htmlFor="pitch">Pitch:</label>
          <span className="slider-value">{pitch.toFixed(1)}</span>
        </div>
        <input
          type="range"
          id="pitch"
          min="0.5"
          max="2"
          step="0.1"
          value={pitch}
          onChange={(e) => setPitch(parseFloat(e.target.value))}
        />
      </div>

      <div className="slider-group">
        <div className="slider-label">
          <label htmlFor="volume">Volume:</label>
          <span className="slider-value">{Math.round(volume * 100)}%</span>
        </div>
        <input
          type="range"
          id="volume"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
        />
      </div>

      <div className="button-group">
        <button
          className="speak-btn"
          onClick={handleSpeak}
          disabled={isSpeaking || !text.trim()}
        >
          {isSpeaking ? '🔊 Speaking...' : '▶️ Speak'}
        </button>
        <button
          className="stop-btn"
          onClick={handleStop}
          disabled={!isSpeaking}
        >
          ⏹️ Stop
        </button>
      </div>

      {isSpeaking && (
        <div className="status speaking">
          🎵 Speaking...
        </div>
      )}

      {error && (
        <div className="status error">
          ⚠️ {error}
        </div>
      )}
    </div>
  )
}
