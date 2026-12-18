import { BookIcon, HomeIcon, PenIcon, UserIcon } from './Icons'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', mobileLabel: 'Home', Icon: HomeIcon },
  { id: 'word', label: 'Word of the Day', mobileLabel: 'Word', Icon: BookIcon },
  { id: 'practice', label: 'Practice', mobileLabel: 'Practice', Icon: PenIcon },
  { id: 'about', label: 'About & Contact', mobileLabel: 'About', Icon: UserIcon },
]

export default function Navbar({ activePage, onNavigate }) {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <button
            type="button"
            className="brand-btn"
            onClick={() => onNavigate('home')}
            aria-label="Go to SpeakRight English Clinic Home"
          >
            <span className="brand-mark" aria-hidden="true">
              SR
            </span>
            <span className="brand-text">
              <span className="brand-name">SpeakRight</span>
              <span className="brand-sub">English Clinic</span>
            </span>
          </button>

          <span className="mobile-header-badge">30-Day Clinic</span>

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className={`nav-pill ${activePage === id ? 'active' : ''}`}
                aria-current={activePage === id ? 'page' : undefined}
                onClick={() => onNavigate(id)}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {NAV_ITEMS.map(({ id, mobileLabel, Icon }) => (
          <button
            key={id}
            type="button"
            className={`mobile-tab ${activePage === id ? 'active' : ''}`}
            aria-current={activePage === id ? 'page' : undefined}
            onClick={() => onNavigate(id)}
          >
            <Icon />
            <span>{mobileLabel}</span>
          </button>
        ))}
      </nav>
    </>
  )
}
