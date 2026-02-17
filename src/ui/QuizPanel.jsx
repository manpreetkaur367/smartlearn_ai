import React, { useState, useEffect } from 'react'

export default function QuizPanel({ quiz = [], onProgress }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)

  // Track progress
  useEffect(() => {
    if (onProgress) {
      const answered = Object.keys(answers).length
      onProgress({ current: answered, total: quiz.length })
    }
  }, [answers, quiz.length, onProgress])

  if (!quiz || !quiz.length) return (
    <div className="card glass-card hover-glow">
      <h3 className="text-lg font-bold">Quiz</h3>
      <div className="mt-3">
        <div className="skeleton" style={{ height: 18, width: '60%' }} />
      </div>
    </div>
  )

  const q = quiz[index]

  function selectChoice(i) {
    if (showResults) return
    setAnswers(prev => ({ ...prev, [index]: i }))
  }

  function next() {
    if (index < quiz.length - 1) setIndex(index + 1)
    else setShowResults(true)
  }

  function prev() {
    if (index > 0) setIndex(index - 1)
  }

  function calcScore() {
    let correct = 0
    quiz.forEach((q, i) => {
      if (typeof answers[i] === 'number' && answers[i] === q.answerIndex) correct++
    })
    return { correct, total: quiz.length }
  }

  function retake() {
    setAnswers({})
    setIndex(0)
    setShowResults(false)
  }

  if (showResults) {
    const { correct, total } = calcScore()
    const percentage = Math.round((correct / total) * 100)
    
    return (
      <div className="card glass-card hover-glow celebrate">
        <h3 className="text-lg font-bold">🎯 Quiz Results</h3>
        <div className="mt-4">
          <div style={{
            padding: '24px',
            background: percentage >= 70 
              ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(5, 150, 105, 0.15))' 
              : percentage >= 50 
              ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(217, 119, 6, 0.15))'
              : 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.15))',
            borderRadius: 'var(--radius-lg)',
            textAlign: 'center',
            marginBottom: '24px',
            border: '2px solid ' + (percentage >= 70 ? 'var(--success)' : percentage >= 50 ? 'var(--warning)' : 'var(--error)'),
            boxShadow: percentage >= 70 ? 'var(--shadow-glow)' : 'var(--shadow-lg)'
          }}>
            <div style={{ 
              fontSize: '56px', 
              fontWeight: 900, 
              marginBottom: '12px',
              background: percentage >= 70 
                ? 'linear-gradient(135deg, var(--success), var(--success-light))' 
                : percentage >= 50 
                ? 'linear-gradient(135deg, var(--warning), var(--warning-light))'
                : 'linear-gradient(135deg, var(--error), var(--error-light))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              {percentage}%
            </div>
            <div style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>
              {correct} / {total} correct
            </div>
            <div className={`badge ${percentage >= 90 ? 'success' : percentage >= 70 ? 'info' : percentage >= 50 ? 'warning' : 'error'}`} style={{ marginTop: '12px' }}>
              {percentage >= 90 ? '🏆 Outstanding!' : percentage >= 70 ? '⭐ Great Job!' : percentage >= 50 ? '👍 Good Effort!' : '📚 Keep Practicing!'}
            </div>
          </div>
          <div className="mt-4 space-y-4">
            {quiz.map((qq, qi) => {
              const user = answers[qi]
              const isAnsweredCorrectly = user === qq.answerIndex
              return (
                <div key={qi} className="card fade-in" style={{ 
                  padding: 'var(--spacing-md)',
                  border: '2px solid ' + (isAnsweredCorrectly ? 'var(--success)' : user !== undefined ? 'var(--error-light)' : 'var(--border)'),
                  animationDelay: `${qi * 0.1}s`
                }}>
                  <div style={{ 
                    fontWeight: 700, 
                    fontSize: 'var(--font-size-base)',
                    marginBottom: 'var(--spacing-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-sm)'
                  }}>
                    <span className={`badge ${isAnsweredCorrectly ? 'success' : user !== undefined ? 'error' : 'info'}`}>
                      Q{qi+1}
                    </span>
                    {qq.question}
                  </div>
                  <div className="mt-3 space-y-2">
                    {qq.choices.map((c, ci) => {
                      const isCorrect = ci === qq.answerIndex
                      const isSelected = ci === user
                      const cls = isCorrect ? 'choice correct' : isSelected ? 'choice incorrect' : 'choice'
                      return (
                        <div key={ci} className={cls} style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: 'var(--spacing-sm)',
                          cursor: 'default',
                          pointerEvents: 'none'
                        }}>
                          <div style={{ 
                            width: 32, 
                            height: 32,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 'var(--radius-full)',
                            background: isCorrect ? 'var(--success-light)' : isSelected ? 'var(--error-light)' : 'var(--bg-secondary)',
                            color: isCorrect ? 'var(--success)' : isSelected ? 'var(--error)' : 'var(--text-secondary)',
                            fontWeight: 700,
                            fontSize: 'var(--font-size-sm)'
                          }}>
                            {String.fromCharCode(65+ci)}
                          </div>
                          <div style={{ flex: 1 }}>{c}</div>
                          {isCorrect && (
                            <div style={{ 
                              width: 28,
                              height: 28,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              borderRadius: 'var(--radius-full)',
                              background: 'var(--success)',
                              color: 'white',
                              fontSize: '14px',
                              fontWeight: 700
                            }}>✓</div>
                          )}
                          {!isCorrect && isSelected && (
                            <div style={{ 
                              width: 28,
                              height: 28,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              borderRadius: 'var(--radius-full)',
                              background: 'var(--error)',
                              color: 'white',
                              fontSize: '14px',
                              fontWeight: 700
                            }}>✕</div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-4 flex gap-3">
            <button className="btn ghost" onClick={() => { setShowResults(false); setIndex(0) }}>Review</button>
            <button className="btn primary" onClick={retake}>Retake Quiz</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card glass-card hover-glow">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
        <h3 className="text-lg font-bold">📝 Quiz</h3>
        <div className="badge info">{index + 1} / {quiz.length}</div>
      </div>
      
      <div className="progress-bar" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div style={{ width: `${((index + 1) / quiz.length) * 100}%` }}></div>
      </div>

      <div className="mt-4">
        <div className="fade-in" key={index}>
          <div style={{ 
            fontSize: 'var(--font-size-lg)', 
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: 'var(--spacing-lg)',
            lineHeight: 1.6
          }}>
            {`Q${index+1}. ${q.question}`}
          </div>
          <div className="mt-3 space-y-3">
            {q.choices.map((c, i) => (
              <button 
                key={i} 
                onClick={() => selectChoice(i)} 
                className={`choice ${answers[index] === i ? 'selected' : ''}`}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  animationDelay: `${i * 0.1}s`
                }}
              >
                <div style={{ 
                  width: 32,
                  height: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 'var(--radius-full)',
                  background: answers[index] === i ? 'var(--primary)' : 'var(--bg-secondary)',
                  color: answers[index] === i ? 'white' : 'var(--text-secondary)',
                  fontWeight: 700,
                  fontSize: 'var(--font-size-sm)',
                  flexShrink: 0
                }}>
                  {String.fromCharCode(65+i)}
                </div>
                <span style={{ flex: 1 }}>{c}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-between gap-3">
          <button onClick={prev} className="btn ghost" disabled={index===0}>
            ← Previous
          </button>
          <button 
            onClick={next} 
            className="btn primary" 
            disabled={answers[index] === undefined}
            style={{ minWidth: '120px' }}
          >
            {index === quiz.length - 1 ? 'Finish Quiz 🎯' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  )
}
