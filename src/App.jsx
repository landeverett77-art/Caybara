import { useMemo, useState } from 'react';
import './App.css';

const careItems = [
  { title: 'Morning hay', detail: 'Timothy hay & forage', icon: '🌾', tone: 'sand' },
  { title: 'Fresh water', detail: 'Clean & replenish', icon: '💧', tone: 'blue' },
  { title: 'Enrichment', detail: 'Logs, roots & toys', icon: '🪵', tone: 'green' },
];

const weeklyActivities = [
  { day: 'Mon', active: true },
  { day: 'Tue', active: true },
  { day: 'Wed', active: true },
  { day: 'Thu', active: false },
  { day: 'Fri', active: false },
  { day: 'Sat', active: false },
  { day: 'Sun', active: false },
];

function App() {
  const [completed, setCompleted] = useState([]);
  const [selectedDay, setSelectedDay] = useState('Today');

  const progress = useMemo(() => Math.round((completed.length / careItems.length) * 100), [completed]);

  const toggleCare = (title) => {
    setCompleted((items) =>
      items.includes(title) ? items.filter((item) => item !== title) : [...items, title]
    );
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label="Caybara home">
          <span className="brand-mark"><span>Ca</span></span>
          <span>Caybara</span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a className="nav-item active" href="#top" aria-label="Dashboard">
            <span className="nav-icon">⌂</span><span>Overview</span>
          </a>
          <a className="nav-item" href="#care">
            <span className="nav-icon">♥</span><span>Care plan</span>
          </a>
          <a className="nav-item" href="#habitat">
            <span className="nav-icon">♧</span><span>Habitat</span>
          </a>
          <a className="nav-item" href="#insights">
            <span className="nav-icon">↗</span><span>Insights</span>
          </a>
        </nav>

        <div className="profile-card">
          <div className="avatar">MM</div>
          <div>
            <strong>Milo &amp; Moss</strong>
            <span>Family habitat</span>
          </div>
          <button aria-label="Open profile menu">•••</button>
        </div>
      </aside>

      <main id="top">
        <header className="topbar">
          <div>
            <p className="eyebrow">Monday, June 16</p>
            <h1>Good morning, Landeverett</h1>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Notifications">♢<span className="notification-dot" /></button>
            <button className="add-button"><span>＋</span> Add entry</button>
          </div>
        </header>

        <section className="hero" aria-label="Daily habitat status">
          <div className="hero-copy">
            <span className="status-pill"><i /> Habitat healthy</span>
            <h2>Your capybaras are<br />having a great day.</h2>
            <p>All essential care is on track. Milo and Moss<br className="desktop-break" /> are relaxed and well hydrated.</p>
            <button className="outline-button">View habitat <span>→</span></button>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="sun" />
            <div className="hill hill-back" />
            <div className="hill hill-front" />
            <div className="pond" />
            <div className="capybara moss">
              <div className="ear left" /><div className="ear right" />
              <div className="head"><i /><b /></div><div className="body" />
            </div>
            <div className="capybara milo">
              <div className="ear left" /><div className="ear right" />
              <div className="head"><i /><b /></div><div className="body" />
            </div>
            <div className="leaf leaf-one">✦</div><div className="leaf leaf-two">●</div>
          </div>
        </section>

        <section className="dashboard-grid">
          <div className="care-column">
            <div className="section-heading" id="care">
              <div><p className="eyebrow">DAILY ROUTINE</p><h3>Today's care</h3></div>
              <span className="progress-label">{progress}% complete</span>
            </div>

            <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>

            <div className="care-list">
              {careItems.map((item) => {
                const isDone = completed.includes(item.title);
                return (
                  <button
                    className={`care-item ${isDone ? 'done' : ''}`}
                    key={item.title}
                    onClick={() => toggleCare(item.title)}
                  >
                    <span className={`care-icon ${item.tone}`}>{item.icon}</span>
                    <span className="care-text"><strong>{item.title}</strong><small>{item.detail}</small></span>
                    <span className="check" aria-label={isDone ? 'Completed' : 'Mark complete'}>{isDone ? '✓' : ''}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <aside className="activity-card" id="insights">
            <div className="section-heading">
              <div><p className="eyebrow">ACTIVITY</p><h3>This week</h3></div>
              <button className="more-button" aria-label="More activity options">•••</button>
            </div>
            <div className="week">
              {weeklyActivities.map((item) => (
                <button
                  key={item.day}
                  className={`${item.active ? 'active' : ''} ${selectedDay === item.day ? 'selected' : ''}`}
                  onClick={() => setSelectedDay(item.day)}
                >
                  <span>{item.day}</span><i />
                </button>
              ))}
            </div>
            <div className="activity-stat">
              <strong>18.4</strong><span>active hours</span>
              <em>+12%</em>
            </div>
            <div className="mini-chart" aria-label="Weekly activity chart">
              {[42, 58, 49, 72, 64, 81, 68].map((height, index) => (
                <i key={index} style={{ height: `${height}%` }} className={index === 5 ? 'peak' : ''} />
              ))}
            </div>
          </aside>
        </section>

        <section className="habitat-strip" id="habitat">
          <div><span className="metric-icon">◉</span><div><small>WATER TEMP</small><strong>24° C</strong></div></div>
          <div><span className="metric-icon leaf-metric">◒</span><div><small>HUMIDITY</small><strong>68%</strong></div></div>
          <div><span className="metric-icon sun-metric">☀</span><div><small>LIGHT LEVEL</small><strong>Balanced</strong></div></div>
        </section>
      </main>
    </div>
  );
}

export default App;
