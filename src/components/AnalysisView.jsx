import React from 'react'

export default function AnalysisView({ mistakes, mistakeLog, t }) {
  return (
    <section className="page on">
      <h1 className="an-hd">{t.mistakesTitle}</h1>
      {mistakes.length === 0 && mistakeLog.length === 0 && <div className="empty">{t.noMistakes}</div>}
      {mistakes.map(({ question, answer, index }) => (
        <article className="mistake" key={question.id}>
          <div className="mistake-q">
            {index + 1}. {question.q}
          </div>
          <div className="ans-row bad">{t.yourAnswer}: {question.opts[answer]}</div>
          <div className="ans-row ok">{t.correctAnswer}: {question.opts[question.ans]}</div>
          <div className="ans-note">{question.explanation}</div>
        </article>
      ))}
      {mistakes.length === 0 && mistakeLog.length > 0 && (
        <div className="history-list">
          {mistakeLog.slice(0, 8).map((item) => (
            <article className="mistake" key={item.id}>
              <div className="mistake-q">{item.question}</div>
              <div className="ans-row bad">{t.yourAnswer}: {item.yourAnswer || '-'}</div>
              <div className="ans-row ok">{t.correctAnswer}: {item.correctAnswer}</div>
              <div className="ans-note">{item.explanation}</div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
