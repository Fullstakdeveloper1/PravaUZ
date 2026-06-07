import React from 'react'

export default function Home({
  t,
  lang,
  testsCount,
  average,
  startMixedTest,
  topics,
  topicProgress,
  attempts,
  bookmarks,
  weakTopics,
  startTest,
  setActiveStudy,
  setPage,
}) {
  return (
    <>
      <section className="page on">
        <div className="stats-row">
          <div className="stat-box">
            <div className="lbl">{t.tests}</div>
            <div className="val">{testsCount}</div>
          </div>
          <div className="stat-box">
            <div className="lbl">{t.avg}</div>
            <div className="val green">{average === null ? '-' : `${average}%`}</div>
          </div>
        </div>

        <div className="tool-grid">
          <button className="tool-card" onClick={() => startMixedTest('exam')} type="button">
            <span className="tool-title">Imtihon rejimi</span>
            <span className="tool-text">20 savol, 18 ta to'g'ri javob kerak.</span>
          </button>
          <button className="tool-card" onClick={() => setPage('signs')} type="button">
            <span className="tool-title">Belgilar katalogi</span>
            <span className="tool-text">Belgilar turlari va qisqa izohlar.</span>
          </button>
          <button className="tool-card" onClick={() => startMixedTest('daily')} type="button">
            <span className="tool-title">Bugungi 10 savol</span>
            <span className="tool-text">Tezkor kunlik mashq.</span>
          </button>
        </div>

        {weakTopics.length > 0 && (
          <div className="weak-panel">
            <h2>Zaif mavzular</h2>
            <div className="weak-list">
              {weakTopics.map(([topic, count]) => (
                <span key={topic}>{topic}: {count} xato</span>
              ))}
            </div>
          </div>
        )}

        <h1 className="topics-hd">{t.chooseTopic}</h1>
        <div className="topic-list">
          {topics.map((topic) => {
            const pct = topicProgress[topic.id] || 0
            return (
              <button className="topic-card" key={topic.id} onClick={() => startTest(topic)} type="button">
                <span className="topic-left">
                  <span className="topic-icon" style={{ backgroundColor: `${topic.color}18`, color: topic.color }}>
                    {topic.icon}
                  </span>
                  <span>
                    <span className="topic-name">{topic.name}</span>
                    <span className="topic-ct">{t.topicMeta}</span>
                  </span>
                </span>
                <span className="topic-progress">
                  <span className="pct-txt">{pct}%</span>
                  <span className="pbar"><span className="pfill" style={{ width: `${pct}%` }} /></span>
                </span>
              </button>
            )
          })}
        </div>

        <div className="progress-panel">
          <div className="panel-head">
            <h2>{lang === 'uz' ? 'Mavzular bo‘yicha progress' : 'Topic progress'}</h2>
            <span>{lang === 'uz' ? 'Eng yaxshi natija va urinishlar' : 'Best score and attempts'}</span>
          </div>
          <div className="progress-grid">
            {topics.map((topic) => (
              <div className="progress-item" key={topic.id}>
                <span className="progress-name">{topic.name}</span>
                <span className="progress-meta">
                  {topicProgress[topic.id] || 0}% · {attempts[topic.id] || 0} {lang === 'uz' ? 'urinish' : 'tries'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {bookmarks.length > 0 && (
          <div className="progress-panel">
            <div className="panel-head">
              <h2>Saqlangan savollar</h2>
              <span>{bookmarks.length} ta bookmark</span>
            </div>
            <div className="saved-list">
              {bookmarks.slice(0, 4).map((item) => (
                <article className="saved-item" key={item.id}>
                  <b>{item.topic}</b>
                  <span>{item.question}</span>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  )
}
