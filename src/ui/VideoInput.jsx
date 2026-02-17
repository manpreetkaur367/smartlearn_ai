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
    <form className="card input-card glass-card hover-glow fade-in" onSubmit={submit} aria-label="Video submission form">
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: 'var(--radius-lg)',
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '20px'
        }}>
          🎥
        </div>
        <h3 style={{ margin: 0, fontSize: 'var(--font-size-xl)', fontWeight: 800 }}>
          Convert YouTube Video
        </h3>
      </div>
      
      <div className="slide-up" style={{ animationDelay: '0.1s' }}>
        <label className="label" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 'var(--spacing-xs)',
          fontWeight: 700
        }}>
          <span style={{ fontSize: '16px' }}>🔗</span>
          YouTube URL
          <span className="badge info" style={{ fontSize: '10px', padding: '2px 6px' }}>Optional</span>
        </label>
        <input 
          className="input" 
          value={url} 
          onChange={e => setUrl(e.target.value)} 
          placeholder="https://www.youtube.com/watch?v=..." 
          disabled={loading}
          style={{ 
            fontSize: 'var(--font-size-sm)',
            fontFamily: 'monospace'
          }}
        />
      </div>

      <div className="slide-up" style={{ animationDelay: '0.2s' }}>
        <label className="label" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 'var(--spacing-xs)',
          fontWeight: 700,
          marginTop: 'var(--spacing-lg)'
        }}>
          <span style={{ fontSize: '16px' }}>📝</span>
          Transcript Text
          <span className="badge info" style={{ fontSize: '10px', padding: '2px 6px' }}>Optional</span>
        </label>
        <div style={{ 
          fontSize: 'var(--font-size-xs)', 
          color: 'var(--text-muted)', 
          marginBottom: 'var(--spacing-xs)',
          fontStyle: 'italic'
        }}>
          Paste transcript to bypass YouTube extraction
        </div>
        <textarea 
          className="input" 
          value={transcript} 
          onChange={e => setTranscript(e.target.value)} 
          placeholder="Paste transcript here (from YouTube captions, subtitles, or any text source)..."
          disabled={loading}
          rows={6}
          style={{ 
            fontFamily: 'monospace', 
            fontSize: 'var(--font-size-sm)', 
            resize: 'vertical', 
            minHeight: 140,
            lineHeight: 1.6
          }}
        />
      </div>

      <div className="slide-up" style={{ animationDelay: '0.3s' }}>
        <label className="label" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 'var(--spacing-xs)',
          fontWeight: 700,
          marginTop: 'var(--spacing-lg)'
        }}>
          <span style={{ fontSize: '16px' }}>✏️</span>
          Optional Title
        </label>
        <input 
          className="input" 
          value={title} 
          onChange={e => setTitle(e.target.value)} 
          placeholder="Short title for your library" 
          disabled={loading}
          style={{ fontSize: 'var(--font-size-sm)' }}
        />
      </div>
      
      <div className="actions slide-up" style={{ 
        marginTop: 'var(--spacing-xl)',
        animationDelay: '0.4s'
      }}>
        <button 
          type="submit" 
          className="btn primary" 
          disabled={loading || (!url && !transcript.trim())}
          style={{
            width: '100%',
            fontSize: 'var(--font-size-base)',
            fontWeight: 700,
            padding: 'var(--spacing-md) var(--spacing-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--spacing-sm)'
          }}
        >
          {loading ? (
            <>
              <span className="spin" style={{ display: 'inline-block' }}>⚙️</span>
              <span>Processing...</span>
            </>
          ) : (
            <>
              <span>🚀</span>
              <span>Generate Learning Pack</span>
            </>
          )}
        </button>
      </div>
      
      <div className="hint slide-up" style={{ 
        marginTop: 'var(--spacing-md)',
        padding: 'var(--spacing-md)',
        background: 'var(--bg-secondary)',
        borderRadius: 'var(--radius-md)',
        borderLeft: '4px solid var(--info)',
        animationDelay: '0.5s'
      }}>
        <div style={{ 
          fontWeight: 700, 
          marginBottom: 'var(--spacing-xs)',
          color: 'var(--info)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-xs)'
        }}>
          <span>💡</span>
          <span>Flexible Input</span>
        </div>
        <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
          Provide URL only (auto-extract), transcript only (bypass extraction), 
          or both (URL for reference + transcript for content). We'll generate summary, key points, and a 10-question quiz.
        </div>
      </div>
    </form>
  )
}
