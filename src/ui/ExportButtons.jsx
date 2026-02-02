import React from 'react'

export default function ExportButtons({ data }) {
  const exportAsText = () => {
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
  }

  const exportAsJSON = () => {
    const content = JSON.stringify(data, null, 2)
    const blob = new Blob([content], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${(data.title || 'learning-package').replace(/[^a-z0-9]/gi, '-').toLowerCase()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const copyToClipboard = async () => {
    const content = `Summary: ${data.summary}\n\nKey Points:\n${data.keyPoints.map((p, i) => `${i + 1}. ${p}`).join('\n')}`
    try {
      await navigator.clipboard.writeText(content)
      alert('✓ Copied to clipboard!')
    } catch (err) {
      console.error('Copy failed:', err)
    }
  }

  return (
    <div className="export-actions" style={{ display: 'flex', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>
      <button className="btn ghost" onClick={exportAsText} title="Download as text file">
        📄 Export TXT
      </button>
      <button className="btn ghost" onClick={exportAsJSON} title="Download as JSON">
        💾 Export JSON
      </button>
      <button className="btn ghost" onClick={copyToClipboard} title="Copy summary to clipboard">
        📋 Copy
      </button>
    </div>
  )
}
