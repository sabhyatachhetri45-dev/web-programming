import { useState } from 'react';
import { Presentation } from 'lucide-react';
import { CODE_SNIPPETS } from '../data/codeSnippets.js';
import { Clipboard } from '../ui/Clipboard.jsx';
import { CopyButton } from '../ui/CopyButton.jsx';
import { RubberStamp } from '../ui/RubberStamp.jsx';
import { SlipTitle } from '../ui/SlipTitle.jsx';
import { ViewHead } from '../ui/ViewHead.jsx';

const STATE_PROPS = [
  { el: '<select>', prop: 'value' },
  { el: '<textarea>', prop: 'value' },
  { el: 'checkbox', prop: 'checked' },
  { el: 'radio', prop: 'checked' },
];

export function LectureSlidesView() {
  // Slide 6 Sandbox State
  const [query, setQuery] = useState('react');

  // Slide 9 Sandbox State
  const [country, setCountry] = useState('KR');
  const [slideBio, setSlideBio] = useState('');
  const [agree, setAgree] = useState(false);

  // Slide 20 Sandbox State
  const [email, setEmail] = useState('student@university.ac.kr');
  const [password, setPassword] = useState('••••••••');
  const [status, setStatus] = useState('idle');
  const [simulateFail, setSimulateFail] = useState(false);

  const handleSimulatedLogin = (e) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      if (simulateFail) {
        setStatus('error');
      } else {
        setStatus('success');
      }
    }, 850);
  };

  return (
    <div className="view">
      <ViewHead
        icon={Presentation}
        kicker="Lecture Notes · Slides 6, 9 & 20 Reference Sandboxes"
        headingId="section-lecture-slides"
        title="4. Lecture Slides: Controlled Input Patterns"
      >
        <p className="view-head__desc">
          Explore the exact code patterns from your lecture slides side-by-side with live sandboxes: React owning input
          state via <code className="inline-code">value</code> + <code className="inline-code">onChange</code>,
          distinguishing <code className="inline-code">value</code> vs{' '}
          <code className="inline-code inline-code--red">checked</code>, and handling async submission states.
        </p>
        <nav className="jump-links" aria-label="Slides">
          <span className="jump-links__label">Jump to Slide:</span>
          <a href="#slide-6" className="jump-link">Slide 6: SearchBar</a>
          <a href="#slide-9" className="jump-link">Slide 9: Select &amp; Checkbox</a>
          <a href="#slide-20" className="jump-link">Slide 20: Form Submission</a>
        </nav>
      </ViewHead>

      <div className="slide-stack">
        <Clipboard id="slide-6" paper="white" className="anchor-target">
          <SlipTitle
            tag="Slide 6"
            title="Controlled Input Pattern (SearchBar)"
            aside={<CopyButton text={CODE_SNIPPETS.slide6} />}
          />

          <div className="slide-split slide-split--center">
            <pre className="carbon-sheet">
              <code>{CODE_SNIPPETS.slide6}</code>
            </pre>

            <div className="sandbox">
              <span className="sandbox__title">LIVE INTERACTIVE SANDBOX</span>
              <div className="search-row">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value.slice(0, 100))}
                  placeholder="Search..."
                  aria-label="Search"
                  className="search-row__input"
                />
                <button type="button" onClick={() => setQuery('')} className="ink-button ink-button--small">
                  Clear
                </button>
              </div>
              <div>
                <p className="sandbox__line">
                  Searching for: <span className="sandbox__value">&quot;{query}&quot;</span>
                </p>
                <p className="sandbox__count">{query.length} / 100 characters</p>
              </div>
              <p className="sandbox__tip">Live count and Clear are only possible because React owns the value.</p>
            </div>
          </div>
        </Clipboard>

        <Clipboard id="slide-9" paper="mint" className="anchor-target">
          <SlipTitle
            tag="Slide 9"
            title="Controlled Select, Textarea & Checkbox"
            aside={<CopyButton text={CODE_SNIPPETS.slide9} />}
          />

          <div className="slide-split">
            <pre className="carbon-sheet">
              <code>{CODE_SNIPPETS.slide9}</code>
            </pre>

            <div className="sandbox">
              <div className="sandbox__head">
                <span className="sandbox__title">WHICH PROP HOLDS THE STATE?</span>
                <span className="status-chip">
                  {country} · {agree ? 'agreed' : 'unchecked'}
                </span>
              </div>

              <ul className="prop-list">
                {STATE_PROPS.map((item) => (
                  <li key={item.el} className="prop-list__row">
                    <code>{item.el}</code>
                    <span className={`prop-chip prop-chip--${item.prop}`}>{item.prop}</span>
                  </li>
                ))}
              </ul>

              <div className="sandbox__fields">
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  aria-label="Country"
                  className="paper-input paper-select"
                >
                  <option value="KR">South Korea (KR)</option>
                  <option value="UZ">Uzbekistan (UZ)</option>
                  <option value="US">United States (US)</option>
                </select>
                <textarea
                  value={slideBio}
                  onChange={(e) => setSlideBio(e.target.value)}
                  rows={2}
                  placeholder="Controlled textarea..."
                  aria-label="Bio"
                  className="paper-input ruled-input"
                />
                <label className="tick-label">
                  <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                  <span>Agree to terms (checked: {String(agree)})</span>
                </label>
              </div>
            </div>
          </div>
        </Clipboard>

        <Clipboard id="slide-20" paper="pink" className="anchor-target">
          <SlipTitle
            tag="Slide 20"
            title="Async Form Submission (4 Status States)"
            aside={<CopyButton text={CODE_SNIPPETS.slide20} />}
          />

          <div className="slide-split">
            <pre className="carbon-sheet">
              <code>{CODE_SNIPPETS.slide20}</code>
            </pre>

            <div className="sandbox">
              <div className="sandbox__head">
                <span className="sandbox__title">STATUS STATE SANDBOX</span>
                <span className={`status-chip status-chip--${status}`}>status: &apos;{status}&apos;</span>
              </div>

              <form onSubmit={handleSimulatedLogin} className="sandbox__fields">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email"
                  autoComplete="email"
                  className="paper-input"
                />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-label="Password"
                  autoComplete="current-password"
                  className="paper-input"
                />

                <label className="tick-label">
                  <input type="checkbox" checked={simulateFail} onChange={(e) => setSimulateFail(e.target.checked)} />
                  <span>
                    Simulate API error (<code className="inline-code inline-code--red">!res.ok</code>)
                  </span>
                </label>

                <button type="submit" disabled={status === 'loading'} className="ink-button ink-button--wide">
                  {status === 'loading' ? 'Logging in...' : 'Log In'}
                </button>

                <div role="status" className="sandbox__result">
                  {status === 'success' && (
                    <p className="notice notice--ok">
                      <RubberStamp key="ok" word="OK" className="stamp--mini" />
                      success ✓ — Logged in!
                    </p>
                  )}
                  {status === 'error' && <p className="notice notice--bad">error ✗ — Login failed. Check your credentials.</p>}
                </div>
              </form>

              <p className="sandbox__aside">Show the error inline, never in an alert().</p>
            </div>
          </div>
        </Clipboard>
      </div>
    </div>
  );
}
