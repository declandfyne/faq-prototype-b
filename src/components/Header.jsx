const LOGO_URL = 'https://www.figma.com/api/mcp/asset/9015422f-8fff-40f6-ae28-661c4bda956b'
const MENU_LINES_URL = 'https://www.figma.com/api/mcp/asset/b305d3cf-9d70-4d4b-83cc-41df07efab72'
const SEARCH_URL = 'https://www.figma.com/api/mcp/asset/8009e8b6-2527-40ba-9489-5527c0ee14fb'
const BAG_URL = 'https://www.figma.com/api/mcp/asset/f4644d01-f1f8-4d6b-9f29-63f0331fb239'

export default function Header() {
  return (
    <header style={styles.header} className="site-header">
      {/* Top Banner */}
      <div style={styles.banner} className="site-banner">
        <span style={styles.bannerCaption}>HASSLE-FREE RETURNS</span>
        <span style={styles.bannerBody}>100-day free returns*</span>
      </div>

      {/* Navigation Bar */}
      <nav style={styles.nav} className="site-nav">
        <button style={styles.menuBtn} aria-label="Menu">
          <img src={MENU_LINES_URL} alt="" style={{ width: 18, height: 14 }} />
        </button>

        <div style={styles.logoWrap}>
          <img src={LOGO_URL} alt="DFYNE" style={styles.logo} />
        </div>

        <div style={styles.navRight}>
          <button style={styles.iconBtn} aria-label="Search">
            <img src={SEARCH_URL} alt="" style={{ width: 45, height: 45 }} />
          </button>
          <button style={styles.iconBtn} aria-label="Bag">
            <img src={BAG_URL} alt="" style={{ width: 18, height: 18 }} />
          </button>
        </div>
      </nav>

      {/* Returns Banner */}
      <img
        src="/Returns Banner (1).jpg"
        alt="Returns Banner"
        style={styles.returnsBanner}
      />
    </header>
  )
}

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: '#fff',
    width: '100%',
  },
  banner: {
    background: '#000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: '12px 16px',
    color: '#fff',
    flexWrap: 'wrap',
  },
  bannerCaption: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 10,
    letterSpacing: 2.6,
    textTransform: 'uppercase',
  },
  bannerBody: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 13,
    letterSpacing: 0.325,
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '9px 16px',
    position: 'relative',
    minHeight: 63,
  },
  menuBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '8px 4px',
    width: 45,
    height: 45,
    background: 'none',
  },
  logoWrap: {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 33,
    objectFit: 'contain',
  },
  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 0,
  },
  iconBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 45,
    height: 45,
    background: 'none',
  },
  returnsBanner: {
    width: '100%',
    height: 'auto',
    display: 'block',
    maxHeight: 220,
    objectFit: 'cover',
    objectPosition: 'center',
  },
}
