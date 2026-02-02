import React from 'react'

export default function KeyPointsCard({ points = [] }) {
  const loading = !points || points.length === 0;
  return (
    <section className="card keypoints-card">
      <h4>Key Learning Points</h4>
      {loading ? (
        <div style={{ display: 'grid', gap: 8 }}>
          <div className="skeleton" style={{ width: '95%', height: 12 }} />
          <div className="skeleton" style={{ width: '80%', height: 12 }} />
          <div className="skeleton" style={{ width: '90%', height: 12 }} />
          <div className="skeleton" style={{ width: '70%', height: 12 }} />
        </div>
      ) : (
        <ul>
          {points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      )}
    </section>
  )
}
