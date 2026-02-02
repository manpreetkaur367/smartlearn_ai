import React from 'react'

export default function SummaryPanel({ summary }) {
  if (!summary) return (
    <div className="card glass-card hover-glow">
      <h3 className="text-lg font-bold">Summary</h3>
      <div className="mt-3 space-y-2">
        <div className="skeleton" style={{ height: 16, width: '70%' }} />
        <div className="skeleton" style={{ height: 16, width: '100%' }} />
        <div className="skeleton" style={{ height: 16, width: '90%' }} />
      </div>
    </div>
  )

  // Expecting hierarchical headings already present in summary string
  return (
    <article className="card glass-card hover-glow">
      <h1 className="text-2xl font-extrabold">Summary</h1>
      <div className="mt-4 prose">
        {/* render HTML-safe summary (pre-sanitized by backend) */}
        <div dangerouslySetInnerHTML={{ __html: summary }} />
      </div>
    </article>
  )
}
