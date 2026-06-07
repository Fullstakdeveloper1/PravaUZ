export default function Footer({ t, lang, startMixedTest }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div>
            <div className="footer-title">PRAVA TEST</div>
            <div className="footer-text">{t.sub}</div>
          </div>
          <div className="social-row" aria-label="Ijtimoiy tarmoqlar">
            {[
              ['Telegram', 'M21.5 4.5 18.2 19c-.2.9-.8 1.1-1.5.7l-4.6-3.4-2.2 2.1c-.2.2-.4.4-.8.4l.3-4.7 8.6-7.8c.4-.4-.1-.6-.6-.3L6.8 12.7 2.2 11.2c-1-.3-1-1 .2-1.5L20.1 2.8c.8-.3 1.6.2 1.4 1.7z'],
              ['Facebook', 'M14 8h3V4h-3c-3 0-5 2-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9c0-.6.4-1 1-1z'],
              ['Twitter', 'M22 5.8c-.7.3-1.5.5-2.3.6.8-.5 1.4-1.2 1.7-2.2-.8.5-1.6.8-2.5 1A4 4 0 0 0 12 8.8c0 .3 0 .6.1.9A11.4 11.4 0 0 1 3.8 5.5a4 4 0 0 0 1.2 5.3c-.6 0-1.2-.2-1.8-.5v.1a4 4 0 0 0 3.2 3.9c-.3.1-.7.1-1.1.1-.3 0-.5 0-.8-.1a4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18.8a11.3 11.3 0 0 0 6.1 1.8c7.3 0 11.4-6.1 11.4-11.4v-.5c.8-.5 1.5-1.2 2-1.9z'],
              ['Instagram', 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z M16.5 7.5h.01 M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0z'],
            ].map(([label, path]) => (
              <a className="social-link" href="#" key={label} aria-label={label}>
                <svg viewBox="0 0 24 24">
                  <path d={path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="footer-info" aria-label="Platforma haqida">
          <div className="footer-info-item">
            <span className="footer-info-value">20</span>
            <span className="footer-info-label">{lang === 'uz' ? 'savol' : 'questions'}</span>
          </div>
          <div className="footer-info-item">
            <span className="footer-info-value">70%</span>
            <span className="footer-info-label">{lang === 'uz' ? "o'tish bali" : 'pass score'}</span>
          </div>
          <div className="footer-info-item">
            <span className="footer-info-value">UZ/RU</span>
            <span className="footer-info-label">{lang === 'uz' ? 'til tanlovi' : 'language'}</span>
          </div>
        </div>

        <div className="footer-extra">
          <div>
            <b>Maslahat</b>
            <span>Har testdan keyin xatolar tahlilini ko'rib chiqing.</span>
          </div>
          <button onClick={() => startMixedTest('daily')} type="button">10 savol ishlash</button>
        </div>

        <div className="footer-bottom">
          <span>© 2026 PRAVA TEST</span>
          <span>YHQ testlariga tayyorgarlik platformasi</span>
        </div>
      </div>
    </footer>
  )
}
