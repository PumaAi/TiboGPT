export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Primary navigation">
        <a className="wordmark" href="#top" aria-label="TiboGPT home">
          TiboGPT
        </a>
        <a className="profile-link" href="https://x.com/thsottiaux" target="_blank" rel="noreferrer">
          @thsottiaux <span aria-hidden="true">↗</span>
        </a>
      </nav>

      <section className="hero" id="top">
        <div className="eyebrow">
          <span className="pulse" aria-hidden="true" />
          Codex usage status
        </div>

        <h1>
          Has Tibo reset
          <br />
          usage limits of Codex?
          <br />
          <em>Probably!</em>
        </h1>

        <div className="portrait-row">
          <figure className="portrait-wrap">
            <img src="/tibo.png" alt="Tibo Sottiaux" className="portrait" />
          </figure>
          <div className="answer">
            <span className="answer-label">Current answer</span>
            <strong>PROBABLY</strong>
            <span className="answer-note">Last checked: moments ago*</span>
          </div>
        </div>
      </section>

      <footer>
        <p>*No usage limits were harmed in the making of this website.</p>
        <p>Unofficial. Optimistic. Refreshing constantly.</p>
      </footer>
    </main>
  );
}
