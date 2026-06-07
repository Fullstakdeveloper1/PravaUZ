import React from 'react'

export default function ResultsView({ questions, percent, passPercent, t, correctCount, resultHistory, setPage, startMixedTest }) {
  return (
    <section className="page on">
      <div className="result-head">
        <div className="res-circle">
          <div className="res-pct">{questions.length ? `${percent}%` : '-'}</div>
          <div className="res-lbl">{t.score}</div>
        </div>
        <div className={`res-verdict ${percent >= passPercent ? 'pass' : 'fail'}`}>
          {questions.length ? (percent >= passPercent ? t.pass : t.fail) : t.noTest}
        </div>
        <div className="res-sub">
          {questions.length ? t.resultSub(correctCount, questions.length) : t.chooseFirst}
        </div>
      </div>

      <div className="res-stats">
        <div className="rs">
          <div className="rs-v green-v">{correctCount}</div>
          <div className="rs-l">{t.correct}</div>
        </div>
        <div className="rs">
          <div className="rs-v red-v">{questions.length ? questions.length - correctCount : 0}</div>
          <div className="rs-l">{t.wrong}</div>
        </div>
        <div className="rs">
          <div className="rs-v amb">{/* duration placeholder */}</div>
          <div className="rs-l">{t.time}</div>
        </div>
      </div>

      <div className="row2">
        <button className="btn btn-g flex1" onClick={() => setPage('home')} type="button">
          {t.newTest}
        </button>
        <button className="btn btn-w flex1" onClick={() => setPage('analysis')} type="button">
          {t.seeMistakes}
        </button>
      </div>

      {resultHistory.length > 0 && (
        <div className="history-panel">
          <h2>Natija tarixi</h2>
          {resultHistory.map((item) => (
            <div className="history-row" key={item.id}>
              <span>{item.topic}</span>
              <b>{item.percent}%</b>
              <small>{item.correct}/{item.total} · {item.mode === 'exam' ? 'Imtihon' : 'Mashq'} · {item.date}</small>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
