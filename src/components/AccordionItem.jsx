const logoSvgs = {
  klarna: (
    <svg width="64" height="24" viewBox="0 0 64 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Klarna">
      <rect width="64" height="24" rx="4" fill="#FFB3C7"/>
      <text x="32" y="16" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="11" fill="#17120F" letterSpacing="0.3">klarna</text>
    </svg>
  ),
  afterpay: (
    <svg width="80" height="24" viewBox="0 0 80 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Afterpay">
      <rect width="80" height="24" rx="4" fill="#B2FCE4"/>
      <text x="40" y="16" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="11" fill="#000" letterSpacing="0.3">Afterpay</text>
    </svg>
  ),
}

export default function AccordionItem({ question, isOpen, onToggle, onChatClick }) {
  const open = isOpen

  return (
    <div
      style={{
        ...styles.item,
        borderColor: open ? '#464646' : '#e2e2e2',
      }}
    >
      {/* Header row */}
      <button style={styles.titleRow} onClick={onToggle} aria-expanded={open}>
        <span style={styles.titleText}>{question.title}</span>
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
          {question.logos && (
            <div style={styles.logosRow}>
              {question.logos.map((logo) => logoSvgs[logo] && (
                <span key={logo}>{logoSvgs[logo]}</span>
              ))}
            </div>
          )}
          <button style={styles.chatBtn} onClick={() => onChatClick && onChatClick()}>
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
  logosRow: {
    display: 'flex',
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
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
  },
}
