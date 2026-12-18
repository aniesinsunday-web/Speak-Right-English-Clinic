import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import WordOfTheDayPage from './pages/WordOfTheDayPage'
import PracticePage from './pages/PracticePage'
import AboutContactPage from './pages/AboutContactPage'
import { SITE_INFO, WORDS_OF_THE_DAY } from './data/siteData'

const VALID_PAGES = new Set(['home', 'word', 'practice', 'about'])

function getPageFromHash() {
  if (typeof window === 'undefined') return 'home'
  const hash = window.location.hash.replace('#', '').toLowerCase()
  return VALID_PAGES.has(hash) ? hash : 'home'
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash)
  const [selectedDayId, setSelectedDayId] = useState(WORDS_OF_THE_DAY[0].id)

  const selectedWord =
    WORDS_OF_THE_DAY.find((item) => item.id === selectedDayId) || WORDS_OF_THE_DAY[0]

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (page) => {
    if (!VALID_PAGES.has(page)) return
    setActivePage(page)
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <Navbar activePage={activePage} onNavigate={navigate} />

      <main className="main-content">
        <div className="container">
          {activePage === 'home' && (
            <HomePage
              words={WORDS_OF_THE_DAY}
              selectedWord={selectedWord}
              onSelectDay={setSelectedDayId}
              onNavigate={navigate}
            />
          )}
          {activePage === 'word' && (
            <WordOfTheDayPage
              words={WORDS_OF_THE_DAY}
              selectedWord={selectedWord}
              onSelectDay={setSelectedDayId}
              onNavigate={navigate}
            />
          )}
          {activePage === 'practice' && (
            <PracticePage
              words={WORDS_OF_THE_DAY}
              selectedWord={selectedWord}
              onSelectDay={setSelectedDayId}
              onNavigate={navigate}
            />
          )}
          {activePage === 'about' && <AboutContactPage />}
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            <strong>{SITE_INFO.brandName}</strong> · By {SITE_INFO.author}
          </span>
          <span>
            {SITE_INFO.course} · For {SITE_INFO.lecturer}
          </span>
        </div>
      </footer>
    </div>
  )
}
