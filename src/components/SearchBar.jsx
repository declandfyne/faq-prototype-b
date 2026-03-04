import { useState, useRef, useEffect } from 'react'
import { categories } from '../data/faqData.js'

const allQuestions = categories.flatMap((c) =>
  c.questions.map((q) => ({ ...q, categoryId: c.id, categoryLabel: c.label }))
)

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

const STOP_WORDS = new Set([
  'i', 'my', 'a', 'an', 'the', 'is', 'are', 'was', 'were', 'have', 'has', 'had',
  'do', 'did', 'does', 'be', 'been', 'get', 'got', 'to', 'for', 'of', 'in', 'on',
  'at', 'with', 'from', 'about', 'can', 'could', 'would', 'should', 'will', 'just',
  'also', 'and', 'or', 'but', 'if', 'so', 'up', 'out', 'as', 'into', 'not', 'it',
  'its', 'this', 'that', 'there', 'they', 'them', 'some', 'me', 'we', 'us', 'you',
  'he', 'she', 'very', 'still', 'need', 'please', 'want', 'know', 'after', 'before',
  'havent', 'hasnt', 'didnt', 'dont', 'cant', 'wont', 'wasnt', 'werent',
])

const SYNONYMS = {
  arrived:   ['received', 'order not received'],
  arrive:    ['received', 'order not received'],
  delivered: ['received', 'delivery'],
  deliver:   ['received', 'delivery'],
  lost:      ['received', 'missing'],
  gone:      ['received', 'missing'],
  package:   ['order'],
  parcel:    ['order'],
  item:      ['order', 'product'],
  broken:    ['faulty'],
  broke:     ['faulty'],
  damaged:   ['faulty'],
  defective: ['faulty'],
  working:   ['faulty'],
  wrong:     ['wrong'],
  incorrect: ['wrong'],
  different: ['wrong'],
  fit:       ['size', 'sizing'],
  fits:      ['size', 'sizing'],
  tight:     ['size', 'sizing'],
  loose:     ['size', 'sizing'],
  big:       ['size', 'sizing'],
  charged:   ['overcharge'],
  overcharged: ['overcharge'],
  tax:       ['customs', 'duty'],
  duties:    ['customs'],
  import:    ['customs'],
  tariff:    ['customs'],
  fee:       ['customs', 'charge'],
  fees:      ['customs', 'charge'],
  stock:     ['restock'],
  cancel:    ['cancelled'],
  canceled:  ['cancelled'],
  returning: ['return', 'refund'],
  location:  ['address'],
  klarna:    ['buy now pay later'],
  afterpay:  ['buy now pay later'],
  instalment:['buy now pay later'],
  installment:['buy now pay later'],
  point:     ['points', 'rewards'],
  earn:      ['points', 'rewards'],
  redeem:    ['points', 'rewards'],
}

function matchesTerm(term, haystack, words) {
  if (haystack.includes(term)) return true
  if (words.some((w) => w.startsWith(term) || term.startsWith(w))) return true
  const syns = SYNONYMS[term] || []
  return syns.some((s) => haystack.includes(s) || words.some((w) => w.startsWith(s)))
}

function getResults(query) {
  const q = query.trim().toLowerCase().replace(/[''']/g, '')
  if (q.length < 2) return []
  const rawTerms = q.split(/\s+/).filter(Boolean)
  const terms = rawTerms.filter((t) => !STOP_WORDS.has(t) && t.length >= 2)
  const searchTerms = terms.length > 0 ? terms : rawTerms
  return allQuestions.filter((item) => {
    const haystack = `${item.title} ${item.subQuestion || ''} ${stripHtml(item.answer || '')}`.toLowerCase()
    const words = haystack.split(/\s+/)
    return searchTerms.every((term) => matchesTerm(term, haystack, words))
  }).slice(0, 6)
}

export default function SearchBar({ onSelect }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const wrapRef = useRef(null)
  const inputRef = useRef(null)

  const results = getResults(query)
  const showDropdown = open && query.trim().length >= 2

  useEffect(() => {
    function handleClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function handleSelect(item) {
    onSelect({ categoryId: item.categoryId, questionId: item.id })
    setQuery('')
    setOpen(false)
  }

  function clearSearch() {
    setQuery('')
    setOpen(false)
    inputRef.current?.focus()
  }

  return (
    <div ref={wrapRef} style={styles.wrap}>
      <div style={{ ...styles.inputWrap, borderColor: isFocused ? '#000' : 'transparent' }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={styles.searchIcon}>
          <circle cx="6" cy="6" r="4.5" stroke="#aaa" strokeWidth="1.4"/>
          <path d="M9.5 9.5l2.5 2.5" stroke="#aaa" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
          onFocus={() => { setOpen(true); setIsFocused(true) }}
          onBlur={() => setIsFocused(false)}
          placeholder="Search for questions and issues"
          style={styles.input}
          autoComplete="off"
        />
        {query && (
          <button style={styles.clearBtn} onClick={clearSearch} type="button">
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
              <path d="M1 1l6 6M7 1L1 7" stroke="#666" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        )}
      </div>

      {showDropdown && (
        <div style={styles.dropdown}>
          {results.length > 0 ? results.map((item) => (
            <button
              key={item.id}
              style={styles.result}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleSelect(item)}
              type="button"
            >
              <span style={styles.resultTitle}>{item.title}</span>
              <span style={styles.resultCategory}>{item.categoryLabel}</span>
            </button>
          )) : (
            <p style={styles.noResults}>No results for "{query.trim()}"</p>
          )}
        </div>
      )}
    </div>
  )
}

const styles = {
  wrap: {
    position: 'relative',
    padding: '0 16px',
  },
  inputWrap: {
    display: 'flex',
    alignItems: 'center',
    border: '1px solid transparent',
    borderRadius: 12,
    height: 52,
    padding: '0 16px',
    gap: 8,
    background: '#f5f5f5',
    transition: 'border-color 0.15s',
  },
  searchIcon: {
    flexShrink: 0,
  },
  input: {
    flex: 1,
    border: 'none',
    outline: 'none',
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 14,
    letterSpacing: -0.154,
    color: '#000',
    background: 'transparent',
  },
  clearBtn: {
    width: 18,
    height: 18,
    borderRadius: '50%',
    background: '#e8e8e8',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    padding: 0,
    flexShrink: 0,
  },
  dropdown: {
    position: 'absolute',
    top: 'calc(100% + 4px)',
    left: 16,
    right: 16,
    background: '#fff',
    border: '1px solid #e2e2e2',
    borderRadius: 8,
    boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
    zIndex: 50,
    overflow: 'hidden',
  },
  result: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    padding: '10px 14px',
    background: 'none',
    border: 'none',
    borderBottom: '1px solid #f0f0f0',
    cursor: 'pointer',
    textAlign: 'left',
    gap: 8,
  },
  resultTitle: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 12,
    color: '#000',
    flex: 1,
  },
  resultCategory: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 10,
    color: 'rgba(0,0,0,0.4)',
    flexShrink: 0,
    letterSpacing: 0.2,
  },
  noResults: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 12,
    color: 'rgba(0,0,0,0.45)',
    padding: '12px 14px',
    textAlign: 'center',
  },
}
