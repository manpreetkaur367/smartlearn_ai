import React, { useState, useEffect } from 'react'
import Dashboard from './pages/Dashboard'
import DarkModeToggle from './ui/DarkModeToggle'

export default function App() {
  // Keyboard shortcuts
  useEffect(() => {
    function handleKeyPress(e) {
      // Ctrl/Cmd + K: Focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        const searchInput = document.querySelector('input[placeholder*="Search"]')
        if (searchInput) searchInput.focus()
      }
      // Ctrl/Cmd + E: Toggle export menu
      if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault()
        const exportBtn = document.querySelector('button:contains("Export")')
        if (exportBtn) exportBtn.click()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [])

  return (
    <div className="app-root">
      <header className="topbar">
        <div className="brand">✨ Smart Video Learning</div>
        <div className="controls" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Press <kbd style={{ 
              padding: '2px 6px', 
              background: 'var(--border-light)', 
              borderRadius: '4px',
              fontSize: '11px',
              fontFamily: 'monospace'
            }}>Ctrl+K</kbd> to search
          </div>
          <DarkModeToggle />
        </div>
      </header>
      <main>
        <Dashboard />
      </main>
    </div>
  )
}
