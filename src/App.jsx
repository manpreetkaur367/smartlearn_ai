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
        <div className="brand" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="brand-icon" style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
            animation: 'pulse-glow 3s ease-in-out infinite'
          }}>
            ✨
          </div>
          <div>
            <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 800, lineHeight: 1 }}>
              Smart Video Learning
            </div>
            <div style={{ 
              fontSize: 'var(--font-size-xs)', 
              color: 'var(--text-muted)',
              fontWeight: 500,
              marginTop: '2px'
            }}>
              AI-Powered Educational Content
            </div>
          </div>
        </div>
        <div className="controls" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ 
            fontSize: 'var(--font-size-xs)', 
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <kbd>Ctrl+K</kbd>
            <span>to search</span>
          </div>
          <DarkModeToggle />
        </div>
      </header>
      <main className="fade-in">
        <Dashboard />
      </main>
    </div>
  )
}
