import React, { useState, useEffect } from 'react'
import VideoInput from '../ui/VideoInput'
import SummaryPanel from '../ui/SummaryPanel'
import KeyPointsPanel from '../ui/KeyPointsPanel'
import QuizPanel from '../ui/QuizPanel'
import ExportButtons from '../ui/ExportButtons'
import HistoryPanel from '../ui/HistoryPanel'
import VideoPreview from '../ui/VideoPreview'
import StatsPanel from '../ui/StatsPanel'
import ProgressTracker from '../ui/ProgressTracker'
import axios from 'axios'
import api from '../utils/api'

export default function Dashboard() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)
  const [simulate, setSimulate] = useState(false)
  const [backendHealth, setBackendHealth] = useState({ dbConnected: false, openaiKey: false })
  const [processingTime, setProcessingTime] = useState(null)
  const [currentUrl, setCurrentUrl] = useState('')
  const [showHistory, setShowHistory] = useState(false)
  const [quizProgress, setQuizProgress] = useState({ current: 0, total: 0 })

  async function handleSubmit(url, title, transcript) {
    setError(null)
    setLoading(true)
    setCurrentUrl(url || '')
    const startTime = Date.now()
    
    try {
      const resp = simulate
        ? await api.post('/simulate', { url: url || 'direct-transcript', title })
        : transcript
          ? await api.post('/videos/submit', { transcript, title })
          : await api.post('/videos/submit', { url, title })
      
      const endTime = Date.now()
      setProcessingTime((endTime - startTime) / 1000)
      
      // Check if response used fallback mode
      if (resp.data._fallback) {
        setError({
          type: 'warning',
          message: 'OpenAI quota exceeded - using enhanced fallback generator. Content is based on your transcript but may be less polished. Check your OpenAI billing: https://platform.openai.com/settings/organization/billing'
        });
      }
      
      setData(resp.data)
      setQuizProgress({ current: 0, total: resp.data.quiz?.length || 0 })
    } catch (e) {
      const body = e.response?.data;
      if (body && body.code === 'NO_TRANSCRIPT') {
        setError({
          type: 'error',
          message: 'This video does not provide captions. Please try another video or paste the transcript directly.'
        });
      } else if (body && body.error) {
        setError({
          type: 'error',
          message: body.error
        });
      } else {
        setError({
          type: 'error',
          message: e.message || 'Request failed'
        });
      }
    } finally {
      setLoading(false)
    }
  }

  function handleHistorySelect(item) {
    setData(item)
    setCurrentUrl(item.url || '')
    setQuizProgress({ current: 0, total: item.quiz?.length || 0 })
    setShowHistory(false)
  }

  useEffect(() => {
    let mounted = true;
    api.get('/videos/health').then(r => {
      if (!mounted) return;
      setBackendHealth(r.data || {});
    }).catch(() => {});
    return () => { mounted = false };
  }, [])

  return (
    <div className="container">
      <div className="left-col fade-in">
        <div className="card" style={{ padding: 12, marginBottom: 12 }}>
          <label className="label" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" checked={simulate} onChange={e => setSimulate(e.target.checked)} />
            <span style={{ fontSize: 13 }}>Simulate (use sample data, no transcript required)</span>
          </label>
        </div>
        <VideoInput onSubmit={handleSubmit} loading={loading} />
        {currentUrl && <VideoPreview url={currentUrl} />}
        {error && (
          <div className={`toast ${error.type || 'error'} slide-up`} style={{ 
            marginTop: 12,
            backgroundColor: error.type === 'warning' ? '#fff3cd' : '#f8d7da',
            color: error.type === 'warning' ? '#856404' : '#721c24',
            border: error.type === 'warning' ? '1px solid #ffeeba' : '1px solid #f5c6cb'
          }}>
            {error.message || error}
          </div>
        )}
      </div>
      <div className="right-col">
        {(!backendHealth.dbConnected || !backendHealth.openaiKey) && !data && (
          <div className="card hint fade-in" style={{ marginBottom: 12 }}>
            <strong>Running with simulated data</strong>
            <span style={{ marginLeft: 8 }}>Persistence or AI services are unavailable. Results may not be saved and AI output may be mocked.</span>
          </div>
        )}
        {!data && !loading && <div className="empty fade-in">Submit a YouTube URL to generate learning content.</div>}
        {loading && <div className="loader">Processing... This may take a moment for long videos.</div>}
        {data && (
          <div className="fade-in">
            <StatsPanel data={data} processingTime={processingTime} />
            
            {data._fallback && (
              <div className="card hint" style={{ 
                marginBottom: 12, 
                backgroundColor: '#fff3cd', 
                borderLeft: '4px solid #ffc107',
                color: '#856404'
              }}>
                <strong>⚠️ Fallback Mode Active</strong>
                <p style={{ margin: '8px 0 0 0', fontSize: 13 }}>
                  OpenAI quota exceeded. Content generated using enhanced fallback algorithm based on your transcript. 
                  Quality may be reduced. To use AI-powered generation, please add credits to your OpenAI account at{' '}
                  <a href="https://platform.openai.com/settings/organization/billing" target="_blank" rel="noopener noreferrer" style={{ color: '#856404', textDecoration: 'underline' }}>
                    platform.openai.com/billing
                  </a>
                </p>
              </div>
            )}
            
            <ExportButtons data={data} />
            <SummaryPanel summary={data.summary} />
            <KeyPointsPanel points={data.keyPoints} />
            <QuizPanel quiz={data.quiz} onProgress={setQuizProgress} />
            
            {quizProgress.total > 0 && (
              <ProgressTracker current={quizProgress.current} total={quizProgress.total} />
            )}
          </div>
        )}
      </div>
    </div>
  )
}
