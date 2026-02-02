import React from 'react'

export default function ProgressTracker({ current, total }) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0

  return (
    <div className="progress-tracker" style={{ marginTop: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px', fontWeight: 600 }}>
        <span>Progress</span>
        <span>{current} / {total} ({percentage}%)</span>
      </div>
      <div style={{
        width: '100%',
        height: '8px',
        background: 'var(--border-light)',
        borderRadius: 'var(--radius-full)',
        overflow: 'hidden'
      }}>
        <div
          style={{
            width: `${percentage}%`,
            height: '100%',
            background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
            transition: 'width 0.3s ease',
            borderRadius: 'var(--radius-full)'
          }}
        />
      </div>
    </div>
  )
}
