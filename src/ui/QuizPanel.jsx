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
      <div className="card glass-card hover-glow">
        <h3 className="text-lg font-bold">🎯 Quiz Results</h3>
        <div className="mt-4">
          <div style={{
            padding: '20px',
            background: percentage >= 70 ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.1))' : 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.1))',
            borderRadius: 'var(--radius-lg)',
            textAlign: 'center',
            marginBottom: '20px'
          }}>
            <div style={{ fontSize: '48px', fontWeight: 800, marginBottom: '8px' }}>
              {percentage}%
            </div>
            <div style={{ fontSize: '18px', fontWeight: 600 }}>
              {correct} / {total} correct
            </div>
            <div style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '4px' }}>
              {percentage >= 90 ? '🏆 Excellent!' : percentage >= 70 ? '👍 Good job!' : '📚 Keep practicing!'}
            </div>
          </div>
          <div className="mt-4 space-y-4">
            {quiz.map((qq, qi) => {
              const user = answers[qi]
              return (
                <div key={qi} className="p-3 border rounded-lg" style={{ borderColor: 'var(--border)' }}>
                  <div className="font-semibold">{`Q${qi+1}. ${qq.question}`}</div>
                  <div className="mt-2 space-y-2">
                    {qq.choices.map((c, ci) => {
                      const isCorrect = ci === qq.answerIndex
                      const isSelected = ci === user
                      const cls = isCorrect ? 'choice selected' : 'choice'
                      return (
                        <div key={ci} className={cls} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <div style={{ width: 28, textAlign: 'center', fontWeight: 700 }}>{String.fromCharCode(65+ci)}</div>
                          <div style={{ flex: 1 }}>{c}</div>
                          {isCorrect && (<div style={{ color: 'var(--accent)', fontWeight: 700 }}>✓</div>)}
                          {!isCorrect && isSelected && (<div style={{ color: '#b91c1c', fontWeight: 700 }}>✕</div>)}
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
      <h3 className="text-lg font-bold">Quiz</h3>
      <div className="mt-4">
        <div className="transition-opacity duration-400" style={{ opacity: 1 }}>
          <div className="text-sm text-gray-800 font-semibold">{`Q${index+1}. ${q.question}`}</div>
          <div className="mt-3 space-y-2">
            {q.choices.map((c, i) => (
              <button key={i} onClick={() => selectChoice(i)} className={`choice ${answers[index] === i ? 'selected' : ''}`}>
                <div className="flex items-center gap-3"><span className="font-mono text-xs">{String.fromCharCode(65+i)}</span>{c}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex justify-between">
          <button onClick={prev} className="btn ghost" disabled={index===0}>Previous</button>
          <div className="flex gap-2">
            <button onClick={next} className="btn primary">{index === quiz.length - 1 ? 'Finish' : 'Next'}</button>
          </div>
        </div>
      </div>
    </div>
  )
}
