import React from 'react'

function BulletIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="12" cy="12" r="10" fill="#6366f1" opacity="0.12" />
      <path d="M8 12l2 2 6-6" stroke="#6366f1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function KeyPointsPanel({ points = [] }) {
  return (
    <section className="card glass-card hover-glow">
      <h3 className="text-lg font-bold">Key Learning Points</h3>
      <ul className="mt-3 space-y-3">
        {points.map((p, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className="flex-shrink-0 mt-1"><BulletIcon /></span>
            <div className="text-sm text-gray-700">{p}</div>
          </li>
        ))}
      </ul>
    </section>
  )
}
