import React, { useEffect } from 'react'

export default function TestView({
  loading,
  currentQuestion,
  t,
  questions,
  current,
  timeLeft,
  formatTime,
  letters,
  answers,
  chooseAnswer,
  nextQuestion,
  toggleBookmark,
  bookmarks,
  done,
  onGoto,
  onPrev,
}) {

  useEffect(() => {
    function handleKey(e) {
      if (!questions || !questions.length) return
      if (e.key >= '1' && e.key <= '4') {
        chooseAnswer(Number(e.key) - 1)
        return
      }
      if (e.key === 'ArrowLeft') {
        onPrev()
        return
      }
      if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
        nextQuestion()
        return
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [questions, chooseAnswer, nextQuestion, onPrev])
  return (
    <section className="page on">
      {loading && (
        <div className="loading-state" role="status" aria-live="polite">
          <div className="spinner" />
          <div className="loading-msg">{t.loading}</div>
        </div>
      )}

      {!loading && currentQuestion && (
        <>
          <div className="test-top">
            <div className="q-info">
              {t.question} <b>{current + 1}</b>/<b>{questions.length}</b>
            </div>
            <div className="timer-box">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l4 2" />
              </svg>
              <span>{formatTime(timeLeft)}</span>
            </div>
          </div>

          <div className="dots" role="group" aria-label="Savol navigatsiyasi">
              {questions.map((question, index) => {
              const isWrong = done && answers[index] !== question.ans
              return (
                <button
                  aria-label={`${t.question} ${index + 1}${index === current ? ' (joriy)' : ''}`}
                  aria-pressed={index === current}
                  aria-current={index === current ? 'step' : undefined}
                  className={[
                    'dot',
                    answers[index] !== null ? 'ans' : '',
                    index === current ? 'cur' : '',
                    isWrong ? 'err' : '',
                  ].join(' ')}
                  key={question.id}
                  onClick={() => onGoto && onGoto(index)}
                  type="button"
                />
              )
            })}
          </div>

          <article className="q-card">
            <div className="q-card-head">
              <div id="current-question-label" className="q-num">{current + 1}-{t.questionSuffix}</div>
              <button
                className={`bookmark-btn ${bookmarks.some((item) => item.id === currentQuestion.id) ? 'on' : ''}`}
                onClick={() => toggleBookmark(currentQuestion)}
                type="button"
              >
                Saqlash
              </button>
            </div>
            <div className="q-txt">{currentQuestion.q}</div>
            <div className="topic-tag">{currentQuestion.topic}</div>
            <div className="opts" role="group" aria-labelledby="current-question-label">
              {currentQuestion.opts.map((option, index) => {
                const selected = answers[current] === index
                const ok = done && currentQuestion.ans === index
                const bad = done && selected && !ok
                return (
                  <button
                    className={['opt', selected ? 'sel' : '', ok ? 'ok' : '', bad ? 'bad' : ''].join(' ')}
                    key={option}
                    onClick={() => chooseAnswer(index)}
                    type="button"
                    aria-pressed={selected}
                  >
                    <span className="opt-letter">{letters[index]}</span>
                    {option}
                  </button>
                )
              })}
            </div>
          </article>

            <div className="row-btns">
            <button className="btn btn-w" onClick={() => onPrev && onPrev()} type="button">
              {t.prev}
            </button>
            <button className="btn btn-g" onClick={nextQuestion} type="button">
              {current === questions.length - 1 ? t.finish : t.next}
            </button>
          </div>
        </>
      )}
    </section>
  )
}
