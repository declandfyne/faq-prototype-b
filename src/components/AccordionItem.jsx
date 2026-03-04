import { useState } from 'react'

const ICONS = {
  alert: (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path d="M7.5 1.5L1 13.5h13L7.5 1.5z" stroke="#1e1e1e" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7.5 6v3.5" stroke="#1e1e1e" strokeWidth="1.3" strokeLinecap="round"/>
      <circle cx="7.5" cy="11" r="0.75" fill="#1e1e1e"/>
    </svg>
  ),
  clock: (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <circle cx="7.5" cy="7.5" r="6" stroke="#1e1e1e" strokeWidth="1.3"/>
      <path d="M7.5 4.5V7.5l2 1.5" stroke="#1e1e1e" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  help: (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <circle cx="7.5" cy="7.5" r="6" stroke="#1e1e1e" strokeWidth="1.3"/>
      <path d="M5.75 5.75a1.75 1.75 0 1 1 2.5 1.6c-.4.18-.75.57-.75 1.15V9.5" stroke="#1e1e1e" strokeWidth="1.3" strokeLinecap="round"/>
      <circle cx="7.5" cy="11" r="0.75" fill="#1e1e1e"/>
    </svg>
  ),
  star: (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <path d="M7.5 1.5l1.7 3.44 3.8.55-2.75 2.68.65 3.79L7.5 10.2l-3.4 1.79.65-3.79L2 5.49l3.8-.55L7.5 1.5z" stroke="#1e1e1e" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
}

const logoFiles = {
  klarna: '/klarnalogo.svg',
  afterpay: '/afterpaylogo.svg',
  visa: '/visalogo.svg',
  mastercard: '/mastercardlogo.svg',
  amex: '/amexlogo.svg',
}

export default function AccordionItem({ question, isOpen, onToggle, onChatClick }) {
  const open = isOpen
  const [chatActive, setChatActive] = useState(false)

  function handleChatClick() {
    if (chatActive) return
    setChatActive(true)
    setTimeout(() => {
      onChatClick && onChatClick()
      setTimeout(() => setChatActive(false), 300)
    }, 380)
  }

  return (
    <div style={open ? styles.itemOpen : styles.item}>
      {/* Header row */}
      <button
        className="accordion-item-btn"
        style={{
          ...styles.titleRow,
          background: open ? '#000' : 'transparent',
          borderRadius: open ? '10px 10px 0 0' : 0,
        }}
        onClick={onToggle}
        aria-expanded={open}
      >
        <div style={styles.titleGroup}>
          <span style={{ ...styles.titleText, color: open ? '#fff' : '#1e1e1e' }}>{question.title}</span>
          {question.headerSubtitle && (
            <span style={{ ...styles.headerSubtitle, color: open ? 'rgba(255,255,255,0.65)' : '#888888' }}>{question.headerSubtitle}</span>
          )}
        </div>
        {question.logos && (
          <div style={styles.headerLogos}>
            {question.logos.map((logo) => logoFiles[logo] && (
              <img key={logo} src={logoFiles[logo]} alt={logo} style={{ ...styles.headerLogoImg, filter: open ? 'invert(1)' : 'none' }} />
            ))}
          </div>
        )}
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
          {open
            ? <path d="M2 7h10" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
            : <path d="M7 2v10M2 7h10" stroke="#000" strokeWidth="1.5" strokeLinecap="round"/>
          }
        </svg>
      </button>

      {/* Expanded content */}
      {open && (
        <div style={styles.body} className="accordion-body-enter">
          {question.subQuestion ? <p style={styles.subQuestion}>{question.subQuestion}</p> : null}
          {question.answer.includes('<')
            ? <div className="accordion-answer-html" style={styles.answer} dangerouslySetInnerHTML={{ __html: question.answer }} />
            : <p style={{ ...styles.answer, whiteSpace: 'pre-line' }}>{question.answer}</p>
          }
          <button
            style={{
              ...styles.chatBtn,
              background: chatActive ? '#000' : '#fff',
              color: chatActive ? '#fff' : '#000',
              transform: chatActive ? 'scale(0.97)' : 'scale(1)',
            }}
            onClick={handleChatClick}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 8c0 3.314-2.686 6-6 6a5.97 5.97 0 0 1-3.071-.844L2 14l.844-2.929A5.97 5.97 0 0 1 2 8c0-3.314 2.686-6 6-6s6 2.686 6 6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
            NEED TO CHAT?
          </button>
        </div>
      )}
    </div>
  )
}

const styles = {
  item: {
    background: '#fff',
    border: '1px solid #e8e8e8',
    borderRadius: 8,
    overflow: 'hidden',
  },
  itemOpen: {
    border: '1px solid #000',
    borderRadius: 10,
    overflow: 'hidden',
  },
  titleRow: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    padding: 16,
    background: 'transparent',
    cursor: 'pointer',
    minHeight: 40,
    transition: 'background-color 0.2s ease',
  },
  titleGroup: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    textAlign: 'left',
  },
  titleText: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 14,
    letterSpacing: 0.168,
    lineHeight: 1.4,
    color: '#1e1e1e',
  },
  headerIcon: {
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
  },
  headerSubtitle: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 11,
    letterSpacing: 0.18,
    lineHeight: 1.3,
    color: '#888888',
  },
  headerLogos: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 0,
    marginLeft: 8,
  },
  headerLogoImg: {
    height: 18,
    width: 'auto',
    display: 'block',
  },
  body: {
    padding: '0 16px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  subQuestion: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 12,
    lineHeight: 1.4,
    color: '#1e1e1e',
  },
  answer: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 12,
    lineHeight: 1.4,
    letterSpacing: 0.18,
    color: '#555555',
  },
  chatBtn: {
    border: '1px solid #000',
    borderRadius: 50,
    height: 34,
    padding: '0 32px',
    width: 'auto',
    background: 'transparent',
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 10,
    letterSpacing: '0.08em',
    color: '#000',
    cursor: 'pointer',
    marginTop: 4,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    transition: 'background 0.18s ease, color 0.18s ease, transform 0.12s ease',
  },
}
