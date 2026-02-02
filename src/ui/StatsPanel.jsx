import React from 'react'

export default function StatsPanel({ data, processingTime }) {
  if (!data) return null

  const stats = [
    {
      label: 'Summary Length',
      value: `${data.summary?.length || 0} chars`,
      icon: '📝'
    },
    {
      label: 'Key Points',
      value: data.keyPoints?.length || 0,
      icon: '🎯'
    },
    {
      label: 'Quiz Questions',
      value: data.quiz?.length || 0,
      icon: '❓'
    },
    {
      label: 'Processing Time',
      value: processingTime ? `${processingTime.toFixed(1)}s` : 'N/A',
      icon: '⚡'
    }
  ]

  return (
    <div className="stats-panel" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
      gap: '12px',
      marginBottom: '16px'
    }}>
      {stats.map((stat, i) => (
        <div
          key={i}
          className="stat-card"
          style={{
            background: 'rgba(99, 102, 241, 0.05)',
            borderRadius: 'var(--radius-lg)',
            padding: '12px',
            textAlign: 'center',
            border: '1px solid var(--border-light)'
          }}
        >
          <div style={{ fontSize: '24px', marginBottom: '4px' }}>{stat.icon}</div>
          <div style={{ fontSize: '18px', fontWeight: 700, marginBottom: '2px' }}>
            {stat.value}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  )
}
