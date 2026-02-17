import React, { useState, useEffect } from 'react'

export default function StatsPanel({ data, processingTime }) {
  if (!data) return null

  const stats = [
    {
      label: 'Summary Length',
      value: data.summary?.length || 0,
      unit: ' chars',
      icon: '📝',
      color: 'linear-gradient(135deg, #6366f1, #8b5cf6)'
    },
    {
      label: 'Key Points',
      value: data.keyPoints?.length || 0,
      unit: '',
      icon: '🎯',
      color: 'linear-gradient(135deg, #10b981, #059669)'
    },
    {
      label: 'Quiz Questions',
      value: data.quiz?.length || 0,
      unit: '',
      icon: '❓',
      color: 'linear-gradient(135deg, #f59e0b, #d97706)'
    },
    {
      label: 'Processing Time',
      value: processingTime ? processingTime.toFixed(1) : 0,
      unit: 's',
      icon: '⚡',
      color: 'linear-gradient(135deg, #ec4899, #be185d)'
    }
  ]

  return (
    <div className="stats-panel scale-in" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
      gap: 'var(--spacing-md)',
      marginBottom: 'var(--spacing-lg)'
    }}>
      {stats.map((stat, i) => (
        <StatCard key={i} stat={stat} delay={i * 0.1} />
      ))}
    </div>
  )
}

function StatCard({ stat, delay }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const end = parseFloat(stat.value) || 0
    const duration = 1000
    const increment = end / (duration / 16)
    
    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 16)

    return () => clearInterval(timer)
  }, [stat.value])

  return (
    <div
      className="stat-card"
      style={{
        background: 'var(--surface)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--spacing-lg)',
        textAlign: 'center',
        border: '2px solid var(--border)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all var(--transition-base)',
        cursor: 'pointer',
        animation: `slideUp 0.6s ease-out ${delay}s backwards`,
        boxShadow: 'var(--shadow-md)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px) scale(1.05)'
        e.currentTarget.style.borderColor = 'var(--primary)'
        e.currentTarget.style.boxShadow = 'var(--shadow-xl), 0 0 40px rgba(99, 102, 241, 0.3)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)'
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.boxShadow = 'var(--shadow-md)'
      }}
    >
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: stat.color,
      }} />
      
      <div style={{ 
        fontSize: '32px', 
        marginBottom: 'var(--spacing-sm)',
        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
      }}>
        {stat.icon}
      </div>
      
      <div style={{ 
        fontSize: 'var(--font-size-3xl)', 
        fontWeight: 800,
        marginBottom: 'var(--spacing-xs)',
        background: stat.color,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}>
        {Math.round(count)}{stat.unit}
      </div>
      
      <div style={{ 
        fontSize: 'var(--font-size-sm)', 
        color: 'var(--text-muted)',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.05em'
      }}>
        {stat.label}
      </div>
    </div>
  )
}
