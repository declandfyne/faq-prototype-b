const categoryIcons = {
  product: (color) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="7" cy="7" r="1.5" fill={color}/>
    </svg>
  ),
  orders: (color) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  sizing: (color) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 7 3 7M21 12H3M21 17H3" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M6 4v3M12 4v3M18 4v3M6 17v3M12 17v3M18 17v3" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  payments: (color) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="5" width="20" height="14" rx="2" stroke={color} strokeWidth="1.5"/>
      <path d="M2 10h20" stroke={color} strokeWidth="1.5"/>
      <path d="M6 15h4" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  rewards: (color) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  customs: (color) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.5"/>
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
}

export default function CategoryGrid({ categories, activeId, onSelect }) {
  return (
    <div style={styles.grid} className="category-grid">
      {categories.map((cat) => {
        const isActive = cat.id === activeId
        const iconColor = isActive ? '#fff' : '#000'
        const icon = categoryIcons[cat.id]
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            style={{
              ...styles.card,
              background: isActive ? '#000' : '#fff',
              color: isActive ? '#fff' : '#000',
              border: isActive ? '1px solid #111111' : '1px solid #d0d0d0',
            }}
          >
            {icon && icon(iconColor)}
            <span style={{ ...styles.cardLabel, color: isActive ? '#fff' : '#000' }}>
              {cat.label}
            </span>
            <span style={{ ...styles.cardSub, color: isActive ? 'rgba(255,255,255,0.75)' : 'rgba(0,0,0,0.6)' }}>
              {cat.subtitle}
            </span>
          </button>
        )
      })}
    </div>
  )
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 10,
    width: '100%',
  },
  card: {
    border: '1px solid #d0d0d0',
    borderRadius: 10,
    height: 120,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    cursor: 'pointer',
    padding: '12px 8px',
    transition: 'background 0.2s, color 0.2s',
  },
  cardLabel: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 14,
    letterSpacing: 0.4368,
    textAlign: 'center',
    whiteSpace: 'nowrap',
  },
  cardSub: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 12,
    letterSpacing: 0.18,
    textAlign: 'center',
    maxWidth: 130,
    lineHeight: 1.5,
  },
}
