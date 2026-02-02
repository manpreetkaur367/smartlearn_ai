import React, { useState } from 'react'

export default function QuizCard({ quiz = [] }) {
  const [answers, setAnswers] = useState({})

  function choose(qIdx, idx) {
    setAnswers(prev => ({ ...prev, [qIdx]: idx }))
  }

  return (
    <section className="card quiz-card">
      <h4>Quiz (10 questions)</h4>
      <ol className="quiz-list">
        {quiz.map((q, i) => (
          <li key={i} className="quiz-item">
            <div className="question">{q.question}</div>
            <div className="choices">
              {q.choices.map((c, ci) => (
                <button key={ci} className={`choice ${answers[i] === ci ? 'selected' : ''}`} onClick={() => choose(i, ci)} aria-pressed={answers[i] === ci}>{String.fromCharCode(65 + ci)}. {c}</button>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
