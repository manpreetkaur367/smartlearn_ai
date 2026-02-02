import React, { useState, useEffect } from 'react'
import api from '../utils/api'

export default function HistoryPanel({ onSelect }) {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const [dbConnected, setDbConnected] = useState(true)

  useEffect(() => {
    loadHistory()
  }, [])

  useEffect(() => {
    console.log('History state updated:', history.length, 'items')
  }, [history])

  async function loadHistory() {
    setLoading(true)
    try {
      const resp = await api.get('/videos/history')
      console.log('History API Response:', resp.data)
      
      // Check if DB is connected (backend returns {message: "DB not connected", list: []})
      if (resp.data.message === 'DB not connected' || (Array.isArray(resp.data.list) && resp.data.list.length === 0 && resp.data.message)) {
        console.log('DB not connected - showing sample history')
        setDbConnected(false)
        // Provide sample history for demonstration when DB is offline
        setHistory([
          {
            _id: 'sample-1',
            title: 'Photosynthesis Process',
            url: 'https://youtube.com/watch?v=sample1',
            summary: 'Photosynthesis is the process by which plants convert sunlight into chemical energy. Chlorophyll in plant cells absorbs light energy from the sun.',
            keyPoints: [
              'Chlorophyll absorbs light energy',
              'Carbon dioxide and water are raw materials',
              'Glucose is produced as energy storage',
              'Oxygen is released as byproduct',
              'Process occurs in two stages'
            ],
            quiz: [
              {
                question: 'What is the primary function of chlorophyll?',
                choices: ['Absorbs light energy', 'Stores glucose', 'Releases oxygen', 'Absorbs water'],
                answerIndex: 0
              },
              {
                question: 'What are the raw materials for photosynthesis?',
                choices: ['Oxygen and glucose', 'Carbon dioxide and water', 'Nitrogen and oxygen', 'Sunlight and soil'],
                answerIndex: 1
              },
              {
                question: 'What is the main product of photosynthesis?',
                choices: ['Oxygen', 'Water', 'Glucose', 'Carbon dioxide'],
                answerIndex: 2
              }
            ],
            createdAt: new Date(Date.now() - 86400000).toISOString()
          },
          {
            _id: 'sample-2',
            title: 'Machine Learning Basics',
            url: 'https://youtube.com/watch?v=sample2',
            summary: 'Machine learning is a subset of AI that enables computers to learn from data without being explicitly programmed. Neural networks are inspired by biological neurons.',
            keyPoints: [
              'ML is a subset of artificial intelligence',
              'Neural networks mimic brain structure',
              'Training requires large datasets',
              'Deep learning has multiple layers',
              'Applications include image recognition'
            ],
            quiz: [
              {
                question: 'What is machine learning?',
                choices: ['A subset of AI', 'A programming language', 'A database system', 'An operating system'],
                answerIndex: 0
              },
              {
                question: 'What do neural networks mimic?',
                choices: ['Computer processors', 'Brain structure', 'Database tables', 'Network routers'],
                answerIndex: 1
              },
              {
                question: 'What does deep learning use?',
                choices: ['Single layer', 'Multiple layers', 'No layers', 'Random layers'],
                answerIndex: 1
              }
            ],
            createdAt: new Date(Date.now() - 172800000).toISOString()
          },
          {
            _id: 'sample-3',
            title: 'Climate Change Overview',
            url: 'https://youtube.com/watch?v=sample3',
            summary: 'Climate change refers to long-term shifts in global temperatures and weather patterns. Human activities, especially burning fossil fuels, have accelerated these changes.',
            keyPoints: [
              'Global temperatures are rising',
              'Greenhouse gases trap heat',
              'Fossil fuels are major contributors',
              'Renewable energy is key solution',
              'Individual actions matter'
            ],
            quiz: [
              {
                question: 'What causes climate change?',
                choices: ['Natural cycles only', 'Greenhouse gases', 'Solar radiation', 'Ocean currents'],
                answerIndex: 1
              },
              {
                question: 'What is a major contributor to climate change?',
                choices: ['Wind energy', 'Solar panels', 'Fossil fuels', 'Hydroelectric power'],
                answerIndex: 2
              },
              {
                question: 'What is a key solution to climate change?',
                choices: ['Using more coal', 'Renewable energy', 'Cutting trees', 'Burning oil'],
                answerIndex: 1
              }
            ],
            createdAt: new Date(Date.now() - 259200000).toISOString()
          }
        ])
        console.log('Sample history set, count:', 3)
      } else {
        console.log('DB connected - using real history')
        setDbConnected(true)
        // Use resp.data if it's an array, otherwise use resp.data.list
        const dataList = Array.isArray(resp.data) ? resp.data : (resp.data.list || [])
        console.log('Real history count:', dataList.length)
        setHistory(dataList)
      }
    } catch (err) {
      console.error('Failed to load history:', err)
      setDbConnected(false)
      setHistory([])
    } finally {
      setLoading(false)
    }
  }

  const filtered = history.filter(item => {
    const searchLower = search.toLowerCase()
    return (
      (item.title || '').toLowerCase().includes(searchLower) ||
      (item.url || '').toLowerCase().includes(searchLower) ||
      (item.summary || '').toLowerCase().includes(searchLower)
    )
  })

  console.log('Filtered history:', filtered.length, 'items, loading:', loading)

  return (
    <div className="card history-panel">
      <h3>📚 History</h3>
      
      {/* Debug info */}
      <div style={{ 
        marginTop: '12px', 
        padding: '8px', 
        background: '#f0f0f0', 
        borderRadius: '4px',
        fontSize: '11px',
        fontFamily: 'monospace'
      }}>
        DEBUG: history.length={history.length}, filtered.length={filtered.length}, loading={loading.toString()}, dbConnected={dbConnected.toString()}
      </div>
      
      {!dbConnected && (
        <div className="toast warning" style={{ 
          marginTop: '12px',
          fontSize: '13px',
          padding: '10px'
        }}>
          ⚠️ Database offline - showing sample history
        </div>
      )}
      
      <input
        type="text"
        className="input"
        placeholder="🔍 Search history..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ marginTop: '12px' }}
      />

      {loading ? (
        <div className="loader">Loading history...</div>
      ) : filtered.length === 0 ? (
        <div className="empty" style={{ marginTop: '16px', padding: '20px', fontSize: '14px' }}>
          {search ? (
            <>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>🔍</div>
              <div>No results found for "{search}"</div>
            </>
          ) : (
            <>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>📭</div>
              <div>No history yet</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
                Process some videos to build your library
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="history-list" style={{ marginTop: '16px', maxHeight: '500px', overflowY: 'auto' }}>
          {filtered.slice(0, 20).map((item) => (
            <div
              key={item._id || item.id}
              className="history-item"
              onClick={() => onSelect(item)}
              style={{
                padding: '14px',
                borderRadius: 'var(--radius-lg)',
                border: '2px solid var(--border)',
                marginBottom: '10px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                background: 'rgba(99, 102, 241, 0.02)'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateX(4px)'
                e.currentTarget.style.borderColor = 'var(--primary)'
                e.currentTarget.style.background = 'rgba(99, 102, 241, 0.08)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateX(0)'
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.background = 'rgba(99, 102, 241, 0.02)'
              }}
            >
              <div style={{ 
                fontWeight: 600, 
                fontSize: '15px', 
                marginBottom: '6px',
                color: 'var(--text-primary)'
              }}>
                {item.title || 'Untitled'}
              </div>
              <div style={{ 
                fontSize: '13px', 
                color: 'var(--text-secondary)',
                marginBottom: '8px',
                lineHeight: '1.4',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical'
              }}>
                {item.summary?.slice(0, 100)}...
              </div>
              <div style={{ 
                fontSize: '12px', 
                color: 'var(--text-muted)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span>
                  📅 {new Date(item.createdAt).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
                <span style={{
                  background: 'var(--primary)',
                  color: 'white',
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '11px',
                  fontWeight: 600
                }}>
                  {item.quiz?.length || 0} questions
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {!dbConnected && filtered.length > 0 && (
        <div style={{
          marginTop: '12px',
          padding: '10px',
          background: 'rgba(99, 102, 241, 0.05)',
          borderRadius: 'var(--radius-md)',
          fontSize: '12px',
          color: 'var(--text-muted)',
          textAlign: 'center'
        }}>
          💡 Start MongoDB to save real history
        </div>
      )}
    </div>
  )
}
