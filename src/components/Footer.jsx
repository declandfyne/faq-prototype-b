import { useState } from 'react'

const LOGO_URL = 'https://www.figma.com/api/mcp/asset/9015422f-8fff-40f6-ae28-661c4bda956b'

const footerLinks = ['ACCOUNT', 'ABOUT', 'DELIVERY AND RETURNS', 'CONTACT']

export default function Footer() {
  const [open, setOpen] = useState(null)

  return (
    <footer style={styles.footer}>
      <div style={styles.divider} />

      <div style={styles.inner}>
        <img src={LOGO_URL} alt="DFYNE" style={styles.logo} />

        <div style={styles.links}>
          {footerLinks.map((link) => (
            <div key={link} style={styles.linkRow}>
              <button
                style={styles.linkBtn}
                onClick={() => setOpen(open === link ? null : link)}
              >
                <span style={styles.linkLabel}>{link}</span>
                <span
                  style={{
                    ...styles.caret,
                    transform: open === link ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                >
                  &#x25BE;
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.flagRow}>
        <span style={styles.flag}>🇬🇧</span>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    background: '#fff',
    width: '100%',
    paddingBottom: 16,
  },
  divider: {
    height: 1,
    background: '#e0e0e0',
    width: '100%',
  },
  inner: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '0 16px',
    gap: 16,
  },
  logo: {
    width: 126,
    height: 42,
    objectFit: 'contain',
    marginTop: 16,
  },
  links: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  linkRow: {
    borderTop: '1px solid #e0e0e0',
    borderBottom: '1px solid #e0e0e0',
    marginBottom: -1,
  },
  linkBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    height: 60,
    padding: '0',
    background: 'none',
    cursor: 'pointer',
  },
  linkLabel: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 9,
    letterSpacing: 2.8,
    color: '#000',
    flex: 1,
    textAlign: 'center',
    fontFeatureSettings: '"lnum" 1, "pnum" 1',
  },
  caret: {
    fontSize: 12,
    color: '#000',
    flexShrink: 0,
    transition: 'transform 0.2s',
  },
  flagRow: {
    padding: '2px 16px 0',
    display: 'flex',
    alignItems: 'center',
  },
  flag: {
    fontSize: 24,
  },
}
