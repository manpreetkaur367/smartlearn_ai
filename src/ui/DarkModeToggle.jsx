import React, { useState, useEffect } from 'react'

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved === 'true'
  })

  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDark)
    localStorage.setItem('darkMode', isDark)
  }, [isDark])

  return (
    <button
      className="btn ghost"
      onClick={() => setIsDark(!isDark)}
      title="Toggle dark mode"
      style={{
        padding: '8px 12px',
        fontSize: '18px',
        minWidth: 'auto'
      }}
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  )
}
