import React from 'react'

export default function Header({ t, lang, changeLang, theme, setTheme, page, setPage }) {
  return (
    <header className="header">
      <div className="logo">
        <div className="logo-mark" aria-hidden="true">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="20" fill="currentColor" opacity="0.16" />
            <circle cx="24" cy="24" r="12" fill="none" stroke="currentColor" strokeWidth="3" />
            <circle cx="24" cy="24" r="4" fill="currentColor" />
            <path d="M12 24h8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M28 24h8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M18 12l8 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M30 12l-8 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M18 36l8-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M30 36l-8-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <div className="logo-title">PravaUZ</div>
          <div className="logo-sub">{t.sub}</div>
        </div>
      </div>

      <nav className="nav" aria-label="Asosiy bo'limlar">
        {[
          ['home', t.nav[0], 'M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z'],
          ['test', t.nav[1], 'M12 20h9 M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z'],
          ['results', t.nav[2], 'M18 20V10 M12 20V4 M6 20v-6'],
          ['analysis', t.nav[3], 'M11 19a8 8 0 1 1 5.7-2.3L21 21'],
        ].map(([id, label, path]) => (
          <button
            className={`nav-item ${page === id ? 'on' : ''}`}
            key={id}
            onClick={() => setPage(id)}
            type="button"
            aria-current={page === id ? 'page' : undefined}
          >
            <svg viewBox="0 0 24 24">
              <path d={path} />
            </svg>
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="lang-row" aria-label="Til tanlash">
        <button
          className="theme-btn"
          onClick={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))}
          type="button"
          aria-label="Rang rejimini almashtirish"
        >
          <svg viewBox="0 0 24 24">
            <path d={theme === 'dark' ? 'M12 3v2 M12 19v2 M4.2 4.2l1.4 1.4 M18.4 18.4l1.4 1.4 M3 12h2 M19 12h2 M4.2 19.8l1.4-1.4 M18.4 5.6l1.4-1.4 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z' : 'M21 12.8A8.5 8.5 0 1 1 11.2 3 6.5 6.5 0 0 0 21 12.8z'} />
          </svg>
        </button>
        <button className={`lang-btn ${lang === 'uz' ? 'on' : ''}`} onClick={() => changeLang('uz')} type="button">
          UZ
        </button>
        <button className={`lang-btn ${lang === 'ru' ? 'on' : ''}`} onClick={() => changeLang('ru')} type="button">
          RU
        </button>
      </div>
    </header>
  )
}
