import React, { useState } from 'react'

export default function ExportButtons({ data }) {
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(null)

  const exportAsText = () => {
    setDownloading('txt')
    const content = `
${data.title || 'Learning Package'}
${'='.repeat((data.title || 'Learning Package').length)}

SUMMARY
-------
${data.summary}

KEY POINTS
----------
${data.keyPoints.map((point, i) => `${i + 1}. ${point}`).join('\n')}

QUIZ (${data.quiz.length} Questions)
------------------------------------
${data.quiz.map((q, i) => `
Question ${i + 1}: ${q.question}
${q.choices.map((c, idx) => `  ${String.fromCharCode(65 + idx)}. ${c}`).join('\n')}
Answer: ${String.fromCharCode(65 + q.answerIndex)}
`).join('\n')}
    `.trim()

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${(data.title || 'learning-package').replace(/[^a-z0-9]/gi, '-').toLowerCase()}.txt`
    a.click()
    URL.revokeObjectURL(url)
    setTimeout(() => setDownloading(null), 800)
  }

  const exportAsJSON = () => {
    setDownloading('json')
    const content = JSON.stringify(data, null, 2)
    const blob = new Blob([content], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${(data.title || 'learning-package').replace(/[^a-z0-9]/gi, '-').toLowerCase()}.json`
    a.click()
    URL.revokeObjectURL(url)
    setTimeout(() => setDownloading(null), 800)
  }

  const copyToClipboard = async () => {
    const content = `Summary: ${data.summary}\n\nKey Points:\n${data.keyPoints.map((p, i) => `${i + 1}. ${p}`).join('\n')}`
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Copy failed:', err)
    }
  }

  return (
    <div className="export-actions fade-in" style={{ display: 'flex', gap: 'var(--spacing-sm)', marginTop: 'var(--spacing-lg)', flexWrap: 'wrap' }}>
      <button 
        className={`btn ${downloading === 'txt' ? 'primary' : 'ghost'}`}
        onClick={exportAsText} 
        data-tooltip="Download as text file"
        disabled={downloading === 'txt'}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-xs)',
          position: 'relative'
        }}
      >
        <span style={{ fontSize: '20px' }}>📄</span>
        <span>{downloading === 'txt' ? 'Downloading...' : 'Export TXT'}</span>
      </button>
      
      <button 
        className={`btn ${downloading === 'json' ? 'primary' : 'ghost'}`}
        onClick={exportAsJSON} 
        data-tooltip="Download as JSON"
        disabled={downloading === 'json'}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-xs)'
        }}
      >
        <span style={{ fontSize: '20px' }}>💾</span>
        <span>{downloading === 'json' ? 'Downloading...' : 'Export JSON'}</span>
      </button>
      
      <button 
        className={`btn ${copied ? 'primary' : 'ghost'}`}
        onClick={copyToClipboard} 
        data-tooltip="Copy summary to clipboard"
        disabled={copied}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--spacing-xs)'
        }}
      >
        <span style={{ fontSize: '20px' }}>{copied ? '✓' : '📋'}</span>
        <span>{copied ? 'Copied!' : 'Copy'}</span>
      </button>
    </div>
  )
}
