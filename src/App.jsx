import { useState, useRef } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import CategoryGrid from './components/CategoryGrid.jsx'
import AccordionItem from './components/AccordionItem.jsx'
import ContactForm from './components/ContactForm.jsx'
import Footer from './components/Footer.jsx'
import { categories } from './data/faqData.js'

export default function App() {
  const [activeCategoryId, setActiveCategoryId] = useState(null)
  const [openQuestionId, setOpenQuestionId] = useState(null)
  const [formPrefill, setFormPrefill] = useState(null)
  const [formHighlighted, setFormHighlighted] = useState(false)
  const [formFocusSubject, setFormFocusSubject] = useState(0)
  const [showForm, setShowForm] = useState(false)
  const contactFormRef = useRef(null)
  const faqSectionRef = useRef(null)
  const frameRef = useRef(null)
  const headerRef = useRef(null)

  const activeCategory = categories.find((c) => c.id === activeCategoryId)

  const CUSTOMS_SUBJECTS = ['🇺🇸 USA', '🇨🇦 Canada', '🇪🇺 Europe', 'All Other Regions']
  function consolidateForForm(questions) {
    let added = false
    return questions.reduce((acc, q) => {
      if (CUSTOMS_SUBJECTS.includes(q.title)) {
        if (!added) { acc.push({ ...q, id: 'customs-consolidated', title: 'Customs Issue' }); added = true }
      } else {
        acc.push(q)
      }
      return acc
    }, [])
  }

  const questionGroups = activeCategory
    ? [{ label: activeCategory.label, questions: consolidateForForm(activeCategory.questions) }]
    : categories.map((c) => ({ label: c.label, questions: consolidateForForm(c.questions) }))

  function getHeaderHeight() {
    return headerRef.current ? headerRef.current.offsetHeight : 0
  }

  function scrollToSection(ref) {
    if (!ref.current || !frameRef.current) return
    const frameTop = frameRef.current.getBoundingClientRect().top
    const targetTop = ref.current.getBoundingClientRect().top
    const offset = targetTop - frameTop + frameRef.current.scrollTop - getHeaderHeight()
    frameRef.current.scrollTo({ top: offset, behavior: 'smooth' })
  }

  function handleSearchSelect({ categoryId, questionId }) {
    setActiveCategoryId(categoryId)
    setOpenQuestionId(questionId)
    setTimeout(() => scrollToSection(faqSectionRef), 100)
  }

  function scrollToForm() {
    if (!contactFormRef.current || !frameRef.current) return
    const frameTop = frameRef.current.getBoundingClientRect().top
    const formTop = contactFormRef.current.getBoundingClientRect().top
    const offset = formTop - frameTop + frameRef.current.scrollTop - getHeaderHeight()
    frameRef.current.scrollTo({ top: offset, behavior: 'smooth' })
    setFormHighlighted(false)
    setTimeout(() => setFormHighlighted(true), 400)
    setTimeout(() => setFormHighlighted(false), 1100)
    setTimeout(() => setFormFocusSubject((n) => n + 1), 500)
  }

  function handleChatClick() {
    setShowForm(true)
    setTimeout(() => scrollToForm(), 100)
  }

  return (
    <div style={styles.page}>
      <div ref={headerRef}>
        <Header />
      </div>

      <div ref={frameRef} style={styles.outerScroll}>
        <img
          src="/Returns Banner (1).jpg"
          alt="Returns Banner"
          className="returns-banner"
          style={styles.returnsBanner}
        />
        <div style={styles.innerFrame} className="main-frame">
        <main style={styles.main} className="main-content">
          <SearchBar onSelect={handleSearchSelect} />

          {/* Heading + body */}
          <section style={styles.ctas}>
            <p style={styles.heroTitle}>How can we help?</p>
            <p style={styles.heroBody}>
              We pride ourselves in the customer service we provide. If there is
              anything at all you need help with. Get in touch.
            </p>
          </section>

          {/* CTA Buttons */}
          <section style={styles.ctaBtns} className="cta-buttons">
            <button style={styles.btnPrimary} className="cta-btn" onClick={() => window.open('https://swap-os.com/', '_blank')}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 4h9a4 4 0 0 1 0 8H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4 7L1 4l3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              MAKE A RETURN
            </button>
            <button style={styles.btnOutline} className="cta-btn" onClick={handleChatClick}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 8c0 3.314-2.686 6-6 6a5.97 5.97 0 0 1-3.071-.844L2 14l.844-2.929A5.97 5.97 0 0 1 2 8c0-3.314 2.686-6 6-6s6 2.686 6 6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
              CHAT TO US
            </button>
          </section>

          <div style={styles.divider} />

          {/* Category grid */}
          <section style={styles.gridWrap}>
            <CategoryGrid
              categories={categories}
              activeId={activeCategoryId}
              onSelect={(id) => {
                const next = id === activeCategoryId ? null : id
                setActiveCategoryId(next)
                setOpenQuestionId(null)
                if (!next) {
                  setShowForm(false)
                  setFormPrefill(null)
                }
                if (next) setTimeout(() => scrollToSection(faqSectionRef), 100)
              }}
            />
          </section>

          {/* FAQ Accordion — only shown when a category is active */}
          {activeCategory && (
            <div className="faq-section-enter" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div ref={faqSectionRef} style={styles.divider} />

              <section style={styles.section}>
                <p style={styles.sectionTitle}>{activeCategory.faqTitle}</p>
                <p style={styles.sectionBody}>{activeCategory.faqSubtitle}</p>
              </section>

              <section style={styles.accordionWrap}>
                {activeCategory.questions.map((q) => (
                  <AccordionItem
                    key={q.id}
                    question={q}
                    isOpen={openQuestionId === q.id}
                    onToggle={() => setOpenQuestionId(openQuestionId === q.id ? null : q.id)}
                    onChatClick={() => {
                      setFormPrefill({ subject: q.title })
                      setShowForm(true)
                      setTimeout(() => scrollToForm(), 100)
                    }}
                  />
                ))}
              </section>
            </div>
          )}

          <div style={styles.divider} />

          {/* Contact Form — always visible, copy adapts to selected category */}
          <div ref={contactFormRef}>
            {showForm && (
              <ContactForm category={activeCategory} prefill={formPrefill} questionGroups={questionGroups} highlighted={formHighlighted} focusSubject={formFocusSubject} />
            )}
          </div>

          <div style={styles.divider} />
        </main>

        <Footer />
        </div>
      </div>
    </div>
  )

}

const styles = {
  page: {
    position: 'fixed',
    inset: 0,
    background: '#fff',
    display: 'flex',
    flexDirection: 'column',
  },
  outerScroll: {
    flex: 1,
    overflowY: 'auto',
    background: '#fff',
  },
  innerFrame: {
    display: 'flex',
    flexDirection: 'column',
    background: '#fff',
  },
  main: {
    flex:1,
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    paddingTop: 16,
  },
  hero: {
    padding: '32px 16px 28px',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    background: '#fff',
  },
  heroTitle: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 25,
    letterSpacing: 0.875,
    color: '#000',
    lineHeight: '32.5px',
  },
  heroBody: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 12,
    letterSpacing: 0.348,
    color: '#555555',
    lineHeight: 1.35,
  },
  ctas: {
    padding: '0 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  ctaBtns: {
    padding: '0 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  btnPrimary: {
    background: '#000',
    border: '1px solid #000',
    borderRadius: 50,
    height: 40,
    width: '100%',
    color: '#fff',
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 10,
    letterSpacing: '0.08em',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  btnOutline: {
    background: '#fff',
    border: '1px solid #000',
    borderRadius: 50,
    height: 40,
    width: '100%',
    color: '#000',
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 10,
    letterSpacing: '0.08em',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  divider: {
    height: 1,
    background: '#e2e2e2',
    margin: '0 16px',
    flexShrink: 0,
  },
  section: {
    padding: '0 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  sectionTitle: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 700,
    fontSize: 18,
    letterSpacing: 1.05,
    color: '#281d1b',
    lineHeight: '19.7969px',
  },
  sectionBody: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 12,
    letterSpacing: 0.18,
    color: '#555555',
    lineHeight: 1.35,
  },
  gridWrap: {
    padding: '20px 16px',
    background: '#fff',
  },
  accordionWrap: {
    padding: '0 16px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  returnsBanner: {
    width: '100%',
    display: 'block',
    maxHeight: 200,
    objectFit: 'cover',
    objectPosition: 'center top',
  },
}
