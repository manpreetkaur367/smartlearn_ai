import React from 'react'

export default function SummaryCard({ summary }) {
  const loading = !summary;
  return (
    <section className="card summary-card">
      <h4>Summary</h4>
      {loading ? (
        <div style={{ display: 'grid', gap: 8 }}>
          <div className="skeleton" style={{ width: '90%', height: 14 }} />
          <div className="skeleton" style={{ width: '100%', height: 14 }} />
          <div className="skeleton" style={{ width: '80%', height: 14 }} />
        </div>
      ) : (
        <p className="summary-text">{summary}</p>
      )}
    </section>
  )
}
