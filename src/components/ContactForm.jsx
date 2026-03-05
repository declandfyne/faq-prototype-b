import { useState, useEffect, useRef } from 'react'

// Mock customer records for prototype demo
const ORDER_RECORDS = [
  { orderNumber: '12345678901', email: 'declan@dfyne.com',      agent: 'Scott'  },
  { orderNumber: '98765432109', email: 'test@example.com',      agent: 'Emma'   },
  { orderNumber: '11223344556', email: 'hannah@example.com',    agent: 'James'  },
  { orderNumber: '55667788990', email: 'sophie@example.com',    agent: 'Sophie' },
  { orderNumber: '10293847561', email: 'liam@example.com',      agent: 'Liam'   },
]

function findRecord(orderNumber, email) {
  return ORDER_RECORDS.find(
    (r) => r.orderNumber === orderNumber.trim() && r.email.toLowerCase() === email.trim().toLowerCase()
  ) || null
}

function validateField(name, value, showOrderNumber) {
  switch (name) {
    case 'subject':
      return value.trim() === '' ? 'Please select a subject' : ''
    case 'firstName':
      return value.trim() === '' ? 'First name is required' : ''
    case 'email':
      if (value.trim() === '') return 'Email is required'
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Please enter a valid email address'
    case 'orderNumber':
      if (!showOrderNumber) return ''
      if (value.trim() === '') return 'Order number is required'
      return value.trim().length !== 11 ? 'Order number must be exactly 11 characters' : ''
    case 'question':
      return value.trim() === '' ? 'Please enter your question' : ''
    default:
      return ''
  }
}

const GreenCheck = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'inline-block', verticalAlign: 'middle', marginLeft: 4, flexShrink: 0 }}>
    <path d="M2 6.5l3 3 5-5" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)


export default function ContactForm({ category, prefill, questionGroups = [], highlighted, focusSubject }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    orderNumber: '',
    subject: '',
    question: '',
  })
  const [touched, setTouched] = useState({})
  const [focused, setFocused] = useState({})
  const [agentPreference, setAgentPreference] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [attachments, setAttachments] = useState([])
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [questionAgentPrefilled, setQuestionAgentPrefilled] = useState(false)
  const subjectRef = useRef(null)

  useEffect(() => {
    if (focusSubject) {
      subjectRef.current?.focus()
    }
  }, [focusSubject])

  useEffect(() => {
    if (prefill?.subject) {
      setForm((prev) => ({ ...prev, subject: prefill.subject }))
    }
  }, [prefill])

  useEffect(() => {
    setAgentPreference(null)
  }, [form.orderNumber])

  const NO_ORDER_SUBJECTS = [
    'When are you restocking?',
    'I have a question about a product',
    'How do I find my size?',
    'Redeeming Points',
    'Customs Issue',
    'Something else',
  ]
  const showOrderNumber = !NO_ORDER_SUBJECTS.includes(form.subject)
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
  const matchedRecord = showOrderNumber && form.orderNumber.trim().length === 11 && isEmailValid
    ? findRecord(form.orderNumber, form.email)
    : null
  const showAgentPicker = matchedRecord !== null
  const previousAgent = matchedRecord ? matchedRecord.agent : null
  const agentPrefillText = previousAgent ? `Give ${previousAgent} as much information as possible.` : null

  useEffect(() => {
    if (previousAgent && agentPrefillText) {
      setForm(prev => ({ ...prev, question: prev.question === '' || questionAgentPrefilled ? agentPrefillText : prev.question }))
      setQuestionAgentPrefilled(true)
    } else if (questionAgentPrefilled) {
      setForm(prev => ({ ...prev, question: '' }))
      setQuestionAgentPrefilled(false)
    }
  }, [previousAgent]) // eslint-disable-line react-hooks/exhaustive-deps

  const REQUIRED_ATTACHMENT_SUBJECTS = ['My product is faulty', 'Wrong Order']
  const requiresAttachment = REQUIRED_ATTACHMENT_SUBJECTS.includes(form.subject)

  const errors = {
    subject: validateField('subject', form.subject, showOrderNumber),
    firstName: validateField('firstName', form.firstName, showOrderNumber),
    email: validateField('email', form.email, showOrderNumber),
    orderNumber: validateField('orderNumber', form.orderNumber, showOrderNumber),
    question: validateField('question', form.question, showOrderNumber),
    agentPreference: showAgentPicker && agentPreference === null ? 'Please choose who you would like to speak with' : '',
    attachments: requiresAttachment && attachments.length === 0 ? 'Please attach at least one image or file showing the fault' : '',
  }

  const isFormValid =
    !errors.subject &&
    !errors.firstName &&
    !errors.email &&
    !errors.orderNumber &&
    !errors.question &&
    !errors.agentPreference &&
    !errors.attachments

  function handleChange(e) {
    let value = e.target.value
    if (e.target.name === 'orderNumber') {
      value = value.replace(/[^A-Z0-9]/g, '').toUpperCase()
    }
    setForm({ ...form, [e.target.name]: value })
  }

  function handleFocus(e) {
    setFocused(prev => ({ ...prev, [e.target.name]: true }))
    if (e.target.name === 'question' && questionAgentPrefilled && agentPrefillText && form.question === agentPrefillText) {
      setForm(prev => ({ ...prev, question: '' }))
      setQuestionAgentPrefilled(false)
    }
  }

  function handleBlur(e) {
    setFocused(prev => ({ ...prev, [e.target.name]: false }))
    setTouched((prev) => ({ ...prev, [e.target.name]: true }))
  }

  function clearField(name) {
    setForm((prev) => ({ ...prev, [name]: '' }))
    setTouched((prev) => ({ ...prev, [name]: false }))
  }

  function handleAttachmentAdd(e) {
    const files = Array.from(e.target.files)
    setAttachments(prev => [...prev, ...files])
    e.target.value = ''
  }

  function removeAttachment(index) {
    setAttachments(prev => prev.filter((_, i) => i !== index))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!isFormValid) {
      setSubmitAttempted(true)
      setTouched({ subject: true, firstName: true, email: true, orderNumber: true, question: true, agentPreference: true, attachments: true })
      return
    }
    setShowModal(true)
  }

  function handleModalClose() {
    setShowModal(false)
    setForm({ firstName: '', lastName: '', email: '', orderNumber: '', subject: '', question: '' })
    setTouched({})
    setAgentPreference(null)
    setAttachments([])
    setSubmitAttempted(false)
    setQuestionAgentPrefilled(false)
  }

  const title = 'Contact Us'
  const subtitle = category
    ? `Get in touch and we'll sort out your ${category.label.toLowerCase()} query. We'll get back to you ASAP.`
    : "Get in touch and we'll sort you out. We'll get back to you ASAP."

  const isFloated = (name) => focused[name] || form[name]?.trim?.() !== ''

  function fieldStyle(name, value = '') {
    const hasError = touched[name] && errors[name]
    const paddingRight = value.trim() !== '' ? 32 : 16
    const borderColor = hasError ? '#e53e3e' : '#d0d0d0'
    return { ...styles.input, borderColor, paddingRight, paddingTop: 18, paddingBottom: 2 }
  }

  function textareaStyle(name, value = '') {
    const hasError = touched[name] && errors[name]
    const paddingRight = value.trim() !== '' ? 32 : 16
    const borderColor = hasError ? '#e53e3e' : '#d0d0d0'
    const isPrefill = name === 'question' && questionAgentPrefilled && value === agentPrefillText
    return { ...styles.textarea, borderColor, paddingRight, color: isPrefill ? '#767676' : '#000', paddingTop: 26 }
  }

  return (
    <>
      {showModal && (
        <div style={styles.modalBackdrop} onClick={handleModalClose}>
          <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalIcon}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="16" fill="#000"/>
                <path d="M9 16.5l5 5 9-9" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p style={styles.modalTitle}>Message sent!</p>
            <p style={styles.modalSubtitle}>
              {agentPreference === 'specific' && previousAgent
                ? `We've passed your message to ${previousAgent}. They'll be in touch soon.`
                : "Thanks for reaching out. We'll get back to you as soon as possible."}
            </p>
            <button style={styles.modalBtn} onClick={handleModalClose}>Done</button>
          </div>
        </div>
      )}

      <div style={styles.wrap} className={highlighted ? 'form-pulse' : ''}>
        <div style={styles.heading}>
          <p style={styles.title}>{title}</p>
          <p style={styles.subtitle}>{subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form} noValidate>

          {/* Subject */}
          <div style={styles.field}>
            <div style={styles.floatingWrap}>
              <select
                ref={subjectRef}
                name="subject"
                value={form.subject}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                style={{
                  ...styles.select,
                  backgroundImage: 'none',
                  borderColor: touched.subject && errors.subject ? '#e53e3e' : '#d0d0d0',
                  paddingRight: form.subject && !errors.subject ? 78 : form.subject ? 54 : 32,
                  paddingTop: 18,
                  paddingBottom: 2,
                }}
              >
                <option value="" disabled></option>
                {questionGroups.length === 1
                  ? questionGroups[0].questions.map((q) => (
                      <option key={q.id} value={q.title}>{q.title}</option>
                    ))
                  : questionGroups.map((group) => (
                      <optgroup key={group.label} label={group.label}>
                        {group.questions.map((q) => (
                          <option key={q.id} value={q.title}>{q.title}</option>
                        ))}
                      </optgroup>
                    ))
                }
                <option value="Something else">Something else</option>
              </select>
              <label style={{
                ...styles.floatingLabel,
                ...(isFloated('subject') ? styles.floatingLabelFloated : {}),
              }}>
                What do you need help with?<span style={styles.required}>*</span>
                {form.subject && !errors.subject && <GreenCheck />}
              </label>
              <span style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', display: 'flex', pointerEvents: 'none' }}>
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1l5 5 5-5" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              {form.subject && (
                <button type="button" style={{ ...styles.iconClear, right: 28 }} onClick={() => clearField('subject')}>
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 1l6 6M7 1L1 7" stroke="#666" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </button>
              )}
            </div>
            {touched.subject && errors.subject && (
              <p style={styles.errorMsg}>{errors.subject}</p>
            )}
          </div>

          {/* Remaining fields — only shown after subject is selected */}
          {form.subject && <div className="faq-section-enter" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* First + Last Name */}
          <div style={styles.row}>
            <div style={styles.fieldHalf}>
              <div style={styles.floatingWrap}>
                <input
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  style={fieldStyle('firstName', form.firstName)}
                />
                <label style={{
                  ...styles.floatingLabel,
                  ...(isFloated('firstName') ? styles.floatingLabelFloated : {}),
                }}>
                  First Name<span style={styles.required}>*</span>
                  {form.firstName.trim() && !errors.firstName && <GreenCheck />}
                </label>
                {form.firstName && (
                  <button type="button" style={styles.iconClear} onClick={() => clearField('firstName')}>
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 1l6 6M7 1L1 7" stroke="#666" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </button>
                )}
              </div>
              {touched.firstName && errors.firstName && (
                <p style={styles.errorMsg}>{errors.firstName}</p>
              )}
            </div>
            <div style={styles.fieldHalf}>
              <div style={styles.floatingWrap}>
                <input
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  style={{ ...styles.input, borderColor: '#d0d0d0', paddingTop: 18, paddingBottom: 2 }}
                />
                <label style={{
                  ...styles.floatingLabel,
                  ...(isFloated('lastName') ? styles.floatingLabelFloated : {}),
                }}>
                  Last Name
                </label>
              </div>
            </div>
          </div>

          {/* Email */}
          <div style={styles.field}>
            <div style={styles.floatingWrap}>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                style={fieldStyle('email', form.email)}
              />
              <label style={{
                ...styles.floatingLabel,
                ...(isFloated('email') ? styles.floatingLabelFloated : {}),
              }}>
                Email<span style={styles.required}>*</span>
                {form.email.trim() && !errors.email && <GreenCheck />}
              </label>
              {form.email && (
                <button type="button" style={styles.iconClear} onClick={() => clearField('email')}>
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 1l6 6M7 1L1 7" stroke="#666" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </button>
              )}
            </div>
            {touched.email && errors.email && (
              <p style={styles.errorMsg}>{errors.email}</p>
            )}
          </div>

          {/* Order Number */}
          {showOrderNumber && (
            <div style={styles.field}>
              <div style={styles.floatingWrap}>
                <input
                  name="orderNumber"
                  value={form.orderNumber}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  maxLength={11}
                  style={fieldStyle('orderNumber', form.orderNumber)}
                />
                <label style={{
                  ...styles.floatingLabel,
                  ...(isFloated('orderNumber') ? styles.floatingLabelFloated : {}),
                }}>
                  Order Number<span style={styles.required}>*</span>
                  {form.orderNumber.trim().length === 11 && !errors.orderNumber && <GreenCheck />}
                </label>
                {form.orderNumber && (
                  <button type="button" style={styles.iconClear} onClick={() => clearField('orderNumber')}>
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 1l6 6M7 1L1 7" stroke="#666" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </button>
                )}
              </div>
              {touched.orderNumber && errors.orderNumber ? (
                <p style={styles.errorMsg}>{errors.orderNumber}</p>
              ) : (
                <p style={styles.charCount}>
                  {form.orderNumber.trim().length > 0 && form.orderNumber.trim().length < 11
                    ? `${form.orderNumber.trim().length}/11 characters`
                    : '11 characters'}
                </p>
              )}
            </div>
          )}

          {/* Agent picker */}
          {showAgentPicker && (
            <div style={styles.agentSection} className="faq-section-enter">
              <div style={styles.greetingBanner} className="banner-reveal">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0, marginTop: 1 }}>
                  <path d="M3 10a7 7 0 1 1 14 0" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" strokeLinecap="round"/>
                  <rect x="2" y="10" width="3" height="5" rx="1.5" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5"/>
                  <rect x="15" y="10" width="3" height="5" rx="1.5" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5"/>
                </svg>
                <p style={styles.greetingText}>
                  Hey {form.firstName.trim()}, {previousAgent} handled your last case — do you want to speak with him?
                </p>
              </div>
              <div style={styles.agentOptions}>
                <button
                  type="button"
                  onClick={() => setAgentPreference('specific')}
                  style={{
                    ...styles.agentCard,
                    borderColor: agentPreference === 'specific' ? '#000' : '#e2e2e2',
                    background: agentPreference === 'specific' ? '#000' : '#fff',
                  }}
                >
                  <div style={{
                    ...styles.agentAvatar,
                    background: agentPreference === 'specific' ? '#fff' : '#000',
                    color: agentPreference === 'specific' ? '#000' : '#fff',
                  }}>
                    {previousAgent[0]}
                  </div>
                  <p style={{ ...styles.agentCardName, color: agentPreference === 'specific' ? '#fff' : '#000' }}>
                    {previousAgent}
                  </p>
                  <div style={styles.agentWaitRow}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="5" cy="5" r="4" stroke={agentPreference === 'specific' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.4)'} strokeWidth="1"/>
                      <path d="M5 3v2l1.5 1" stroke={agentPreference === 'specific' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.4)'} strokeWidth="1" strokeLinecap="round"/>
                    </svg>
                    <p style={{ ...styles.agentWait, color: agentPreference === 'specific' ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.45)' }}>
                      Response time ~15 min
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setAgentPreference('any')}
                  style={{
                    ...styles.agentCard,
                    borderColor: agentPreference === 'any' ? '#000' : '#e2e2e2',
                    background: agentPreference === 'any' ? '#000' : '#fff',
                  }}
                >
                  <div style={{
                    ...styles.agentAvatar,
                    background: agentPreference === 'any' ? '#fff' : '#f0f0f0',
                    color: agentPreference === 'any' ? '#000' : '#555',
                    fontSize: 14,
                  }}>
                    ?
                  </div>
                  <p style={{ ...styles.agentCardName, color: agentPreference === 'any' ? '#fff' : '#000' }}>
                    Any agent
                  </p>
                  <div style={styles.agentWaitRow}>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="5" cy="5" r="4" stroke={agentPreference === 'any' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.4)'} strokeWidth="1"/>
                      <path d="M5 3v2l1.5 1" stroke={agentPreference === 'any' ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.4)'} strokeWidth="1" strokeLinecap="round"/>
                    </svg>
                    <p style={{ ...styles.agentWait, color: agentPreference === 'any' ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.45)' }}>
                      Response time ~2 min
                    </p>
                  </div>
                </button>
              </div>
              {touched.agentPreference && errors.agentPreference && (
                <p style={styles.errorMsg}>{errors.agentPreference}</p>
              )}
            </div>
          )}

          {/* Question */}
          <div style={styles.field}>
            <div style={{ ...styles.floatingWrap, height: 'auto' }}>
              <textarea
                name="question"
                value={form.question}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                style={textareaStyle('question', form.question)}
              />
              <label style={{
                ...styles.floatingLabel,
                top: 14,
                transform: 'none',
                ...(isFloated('question') ? { top: 6, fontSize: 9, color: 'rgba(0,0,0,0.5)' } : {}),
                transition: 'all 0.15s ease',
              }}>
                Tell us more about your problem<span style={styles.required}>*</span>
                {form.question.trim() && !errors.question && <GreenCheck />}
              </label>
              {form.question && (
                <button type="button" style={{ ...styles.iconClear, top: 10, transform: 'none' }} onClick={() => clearField('question')}>
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 1l6 6M7 1L1 7" stroke="#666" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </button>
              )}
            </div>
            {touched.question && errors.question && (
              <p style={styles.errorMsg}>{errors.question}</p>
            )}

            {/* Attachments */}
            <div style={styles.attachArea}>
              <label style={{
                ...styles.attachBtn,
                borderColor: touched.attachments && errors.attachments ? '#e53e3e' : '#d7d7d7',
              }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.5 6.5l-5.5 5.5a3.5 3.5 0 0 1-4.95-4.95l5.5-5.5a2 2 0 0 1 2.83 2.83l-5.5 5.5a.5.5 0 0 1-.71-.71l5.5-5.5" stroke="#000" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {requiresAttachment ? 'Attach files (required)' : 'Attach files'}
                <input
                  type="file"
                  multiple
                  accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx,.txt"
                  onChange={(e) => {
                    handleAttachmentAdd(e)
                    setTouched(prev => ({ ...prev, attachments: true }))
                  }}
                  style={{ display: 'none' }}
                />
              </label>
              {touched.attachments && errors.attachments && (
                <p style={styles.errorMsg}>{errors.attachments}</p>
              )}
              {attachments.length > 0 && (
                <div style={styles.attachList}>
                  {attachments.map((file, i) => (
                    <div key={i} style={styles.attachItem}>
                      <span style={styles.attachName} title={file.name}>{file.name}</span>
                      <button type="button" style={styles.attachRemove} onClick={() => removeAttachment(i)}>
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1 1l6 6M7 1L1 7" stroke="#666" strokeWidth="1.5" strokeLinecap="round"/></svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div style={styles.submitArea}>
            <button
              type="submit"
              style={{
                ...styles.submitBtn,
                background: isFormValid ? '#000' : '#e8e8e8',
                color: isFormValid ? '#fff' : '#aaa',
                cursor: isFormValid ? 'pointer' : 'default',
                transition: 'background 0.2s, color 0.2s',
              }}
            >
              SUBMIT
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {submitAttempted && !isFormValid && (() => {
              const missing = [
                errors.subject && 'subject',
                errors.firstName && 'first name',
                errors.email && 'email',
                showOrderNumber && errors.orderNumber && 'order number',
                errors.question && 'your message',
                showAgentPicker && errors.agentPreference && 'agent preference',
                requiresAttachment && errors.attachments && 'attachment',
              ].filter(Boolean)
              return (
                <p style={styles.submitError}>
                  Please complete: {missing.join(', ')}
                </p>
              )
            })()}
          </div>
          </div>}
        </form>
      </div>
    </>
  )
}

const styles = {
  wrap: {
    padding: '0 16px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  heading: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  title: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 700,
    fontSize: 18,
    letterSpacing: 1.05,
    color: '#281d1b',
    lineHeight: '19.7969px',
  },
  subtitle: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 14,
    color: '#555555',
    lineHeight: 1.4,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: 14,
    alignItems: 'flex-start',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  fieldHalf: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  floatingWrap: {
    position: 'relative',
    height: 52,
  },
  floatingLabel: {
    position: 'absolute',
    left: 16,
    top: '50%',
    transform: 'translateY(-50%)',
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 500,
    fontSize: 13,
    color: 'rgba(0,0,0,0.45)',
    pointerEvents: 'none',
    transition: 'all 0.15s ease',
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    lineHeight: 1,
  },
  floatingLabelFloated: {
    top: 8,
    transform: 'none',
    fontSize: 9,
    color: 'rgba(0,0,0,0.5)',
  },
  label: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 500,
    fontSize: 14,
    letterSpacing: 1.05,
    color: '#000',
    height: 27,
    lineHeight: '27px',
  },
  hint: {
    fontWeight: 400,
    color: 'rgba(0,0,0,0.45)',
  },
  required: {
    color: 'red',
    marginLeft: 1,
  },
  errorMsg: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 10,
    color: '#e53e3e',
    lineHeight: 1.4,
  },
  charCount: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 10,
    color: 'rgba(0,0,0,0.45)',
    lineHeight: 1.4,
  },
  input: {
    border: '1px solid #d0d0d0',
    borderRadius: 4,
    height: 52,
    padding: '0 16px',
    fontSize: 14,
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    letterSpacing: -0.154,
    color: '#000',
    background: '#fff',
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.15s',
  },
  select: {
    border: '1px solid #d0d0d0',
    borderRadius: 4,
    height: 52,
    padding: '0 16px',
    fontSize: 14,
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    letterSpacing: -0.154,
    color: '#000',
    background: '#fff',
    width: '100%',
    outline: 'none',
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23000' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'/%3E%3C/svg%3E")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 16px center',
    paddingRight: 40,
    cursor: 'pointer',
  },
  textarea: {
    border: '1px solid #d0d0d0',
    borderRadius: 4,
    height: 120,
    padding: '14px 16px',
    fontSize: 14,
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    letterSpacing: -0.154,
    color: '#000',
    background: '#fff',
    width: '100%',
    resize: 'vertical',
    outline: 'none',
    transition: 'border-color 0.15s',
  },
  greetingBanner: {
    background: '#000',
    borderRadius: 8,
    padding: '14px 16px',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  greetingText: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 13,
    color: '#fff',
    lineHeight: 1.5,
  },
  agentSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  agentHeading: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 700,
    fontSize: 10,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: 'rgba(0,0,0,0.45)',
  },
  agentSub: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 12,
    color: '#000',
    lineHeight: 1.5,
  },
  agentOptions: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 10,
    marginTop: 4,
  },
  agentCard: {
    border: '1px solid #e2e2e2',
    borderRadius: 8,
    padding: '14px 10px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
    cursor: 'pointer',
    transition: 'background 0.18s, border-color 0.18s',
    background: '#fff',
  },
  agentAvatar: {
    width: 36,
    height: 36,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 700,
    fontSize: 16,
    flexShrink: 0,
    transition: 'background 0.18s, color 0.18s',
  },
  agentCardName: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 13,
    transition: 'color 0.18s',
  },
  agentWaitRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  agentWait: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 10,
    letterSpacing: 0.2,
    transition: 'color 0.18s',
  },
  iconClear: {
    position: 'absolute',
    right: 8,
    top: '50%',
    transform: 'translateY(-50%)',
    width: 18,
    height: 18,
    borderRadius: '50%',
    background: '#e8e8e8',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    border: 'none',
    padding: 0,
  },
  attachArea: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    marginTop: 4,
  },
  attachBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 10,
    letterSpacing: 0.2,
    color: '#000',
    cursor: 'pointer',
    border: '1px solid #d7d7d7',
    borderRadius: 5,
    padding: '6px 10px',
    width: 'fit-content',
    userSelect: 'none',
  },
  attachList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  attachItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    background: '#f5f5f5',
    borderRadius: 5,
    padding: '5px 8px',
  },
  attachName: {
    fontFamily: 'Raleway, sans-serif',
    fontSize: 10,
    color: '#000',
    flex: 1,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  attachRemove: {
    background: '#e8e8e8',
    border: 'none',
    borderRadius: '50%',
    width: 18,
    height: 18,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
    padding: 0,
  },
  submitArea: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  submitBtn: {
    border: 'none',
    borderRadius: 50,
    height: 40,
    width: '100%',
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 10,
    letterSpacing: '0.08em',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  submitError: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 10,
    color: '#e53e3e',
    lineHeight: 1.5,
    textAlign: 'center',
  },
  modalBackdrop: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.45)',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    zIndex: 100,
    animation: 'fadeIn 0.2s ease',
  },
  modalCard: {
    background: '#fff',
    borderRadius: '20px 20px 0 0',
    padding: '32px 24px 40px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 12,
    animation: 'slideUp 0.3s ease',
  },
  modalIcon: {
    marginBottom: 4,
  },
  modalTitle: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 18,
    color: '#000',
    letterSpacing: 0.2,
  },
  modalSubtitle: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 13,
    color: 'rgba(0,0,0,0.55)',
    textAlign: 'center',
    lineHeight: 1.5,
    marginBottom: 8,
  },
  modalBtn: {
    background: '#000',
    border: 'none',
    borderRadius: 50,
    height: 40,
    width: '100%',
    color: '#fff',
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 10,
    letterSpacing: 0.312,
    cursor: 'pointer',
  },
}
