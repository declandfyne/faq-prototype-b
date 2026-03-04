import { useState } from 'react'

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
    <div
      style={{
        ...styles.item,
        borderColor: open ? 'rgb(182 182 182)' : '#e2e2e2',
      }}
    >
      {/* Header row */}
      <button style={styles.titleRow} onClick={onToggle} aria-expanded={open}>
        <span style={styles.titleText}>{question.title}</span>
        {question.logos && (
          <div style={styles.headerLogos}>
            {question.logos.map((logo) => logoFiles[logo] && (
              <img key={logo} src={logoFiles[logo]} alt={logo} style={styles.headerLogoImg} />
            ))}
          </div>
        )}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            flexShrink: 0,
            transition: 'transform 0.2s',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          <path d="M5 7.5L10 12.5L15 7.5" stroke="#1e1e1e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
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
    border: '1px solid #e2e2e2',
    borderRadius: 4,
    overflow: 'hidden',
    transition: 'border-color 0.2s',
  },
  titleRow: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    padding: 16,
    background: 'none',
    cursor: 'pointer',
    minHeight: 40,
  },
  titleText: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 14,
    letterSpacing: 0.168,
    lineHeight: 1.4,
    color: '#1e1e1e',
    textAlign: 'left',
    flex: 1,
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
    color: '#1e1e1e',
  },
  chatBtn: {
    border: '1px solid #000',
    borderRadius: 62,
    height: 34,
    padding: '4px 8px',
    width: '100%',
    background: '#fff',
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 10,
    letterSpacing: 0.29,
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
