import React, { useState } from 'react'

export default function VideoInput({ onSubmit, loading }) {
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [transcript, setTranscript] = useState('')

  function submit(e) {
    e.preventDefault()
    // Allow submission with URL, transcript, or both
    if (!url && !transcript.trim()) {
      return // Need at least one
    }
    onSubmit(url || null, title, transcript.trim() || null)
  }

  return (
    <form className="card input-card" onSubmit={submit} aria-label="Video submission form">
      <h3>Convert YouTube Video</h3>
      
      <label className="label">YouTube URL (optional if transcript provided)</label>
      <input 
        className="input" 
        value={url} 
        onChange={e => setUrl(e.target.value)} 
        placeholder="https://www.youtube.com/watch?v=..." 
        disabled={loading} 
      />

      <label className="label">
        Transcript Text (optional - bypass YouTube extraction)
        <span style={{ fontSize: 12, fontWeight: 400, marginLeft: 8, opacity: 0.7 }}>
          If provided, uses this instead of extracting from URL
        </span>
      </label>
      <textarea 
        className="input" 
        value={transcript} 
        onChange={e => setTranscript(e.target.value)} 
        placeholder="Paste transcript here (from YouTube captions, subtitles, or any text source)..."
        disabled={loading}
        rows={6}
        style={{ fontFamily: 'monospace', fontSize: 13, resize: 'vertical', minHeight: 140 }}
      />

      <label className="label">Optional Title</label>
      <input 
        className="input" 
        value={title} 
        onChange={e => setTitle(e.target.value)} 
        placeholder="Short title for your library" 
        disabled={loading} 
      />
      
      <div className="actions">
        <button type="submit" className="btn primary" disabled={loading || (!url && !transcript.trim())}>
          {loading ? 'Processing...' : 'Generate Learning Pack'}
        </button>
      </div>
      
      <p className="hint">
        <strong>Flexible input:</strong> Provide URL only (auto-extract), transcript only (bypass extraction), 
        or both (URL for reference + transcript for content). We'll generate summary, key points, and a 10-question quiz.
      </p>
    </form>
  )
}
