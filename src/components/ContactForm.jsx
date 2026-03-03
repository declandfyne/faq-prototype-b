import { useState, useEffect } from 'react'

export default function ContactForm({ category, prefill, questions = [], highlighted }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    orderNumber: '',
    subject: '',
    question: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (prefill?.subject) {
      setForm((prev) => ({ ...prev, subject: prefill.subject }))
    }
  }, [prefill])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  const NO_ORDER_SUBJECTS = [
    'When are you restocking?',
    'I have a question about a product',
    'How do I find my size?',
    'Redeeming Points',
    '🇺🇸 USA',
    '🇨🇦 Canada',
    '🇪🇺 Europe',
    'All Other Regions',
  ]
  const showOrderNumber = !NO_ORDER_SUBJECTS.includes(form.subject)

  const title = category ? category.faqTitle : 'Need to contact us?'
  const subtitle = category
    ? `Get in touch and we'll sort out your ${category.label.toLowerCase()} query. We'll get back to you ASAP.`
    : "Get in touch and we'll sort you out. We'll get back to you ASAP."

  if (submitted) {
    return (
      <div style={styles.wrap}>
        <div style={styles.successWrap}>
          <p style={styles.title}>Message sent!</p>
          <p style={styles.subtitle}>We'll get back to you as soon as possible.</p>
          <button style={styles.submitBtn} onClick={() => setSubmitted(false)}>
            Send another
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.wrap} className={highlighted ? 'form-pulse' : ''}>
      <div style={styles.heading}>
        <p style={styles.title}>{title}</p>
        <p style={styles.subtitle}>{subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Subject */}
        <div style={styles.field}>
          <label style={styles.label}>
            What do you need help with?<span style={styles.required}>*</span>
          </label>
          <select
            name="subject"
            value={form.subject}
            onChange={handleChange}
            required
            style={styles.select}
          >
            <option value="" disabled>Select a subject</option>
            {questions.map((q) => (
              <option key={q.id} value={q.title}>{q.title}</option>
            ))}
          </select>
        </div>

        {/* First + Last Name */}
        <div style={styles.row}>
          <div style={styles.fieldHalf}>
            <label style={styles.label}>
              First Name<span style={styles.required}>*</span>
            </label>
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="Hannah"
              required
              style={styles.input}
            />
          </div>
          <div style={styles.fieldHalf}>
            <label style={styles.label}>Last Name</label>
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Pearson"
              style={styles.input}
            />
          </div>
        </div>

        {/* Email */}
        <div style={styles.field}>
          <label style={styles.label}>
            Email<span style={styles.required}>*</span>
          </label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="hp@example.com"
            required
            style={styles.input}
          />
        </div>

        {/* Order Number — hidden for subjects that don't need it */}
        {showOrderNumber && (
          <div style={styles.field}>
            <label style={styles.label}>
              What is your order number?<span style={styles.required}>*</span>
            </label>
            <input
              name="orderNumber"
              value={form.orderNumber}
              onChange={handleChange}
              placeholder="12345678910"
              required
              style={styles.input}
            />
          </div>
        )}

        {/* Question */}
        <div style={styles.field}>
          <label style={styles.label}>What is your question?*</label>
          <textarea
            name="question"
            value={form.question}
            onChange={handleChange}
            placeholder="I need help with something"
            required
            style={styles.textarea}
          />
        </div>

        <button type="submit" style={styles.submitBtn}>
          Submit
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </form>
    </div>
  )
}

const styles = {
  wrap: {
    padding: '0 16px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: 27,
  },
  heading: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  title: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 16,
    letterSpacing: -0.32,
    color: '#281d1b',
    lineHeight: 'normal',
  },
  subtitle: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 14,
    color: '#000',
    lineHeight: 1.4,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 27,
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: 14,
    height: 60,
    alignItems: 'center',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  fieldHalf: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  label: {
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 600,
    fontSize: 10,
    letterSpacing: -0.11,
    color: '#000',
    lineHeight: 1.5,
  },
  required: {
    color: 'red',
  },
  input: {
    border: '1px solid #d7d7d7',
    borderRadius: 5,
    height: 40,
    padding: '0 8px',
    fontSize: 14,
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    letterSpacing: -0.154,
    color: '#000',
    background: '#fff',
    width: '100%',
    outline: 'none',
  },
  select: {
    border: '1px solid #d7d7d7',
    borderRadius: 5,
    height: 40,
    padding: '0 8px',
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
    backgroundPosition: 'right 12px center',
    paddingRight: 32,
    cursor: 'pointer',
  },
  textarea: {
    border: '1px solid #d7d7d7',
    borderRadius: 5,
    height: 111,
    padding: '8px',
    fontSize: 14,
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    letterSpacing: -0.154,
    color: '#000',
    background: '#fff',
    width: '100%',
    resize: 'vertical',
    outline: 'none',
  },
  submitBtn: {
    background: '#e8e8e8',
    border: '1px solid #c9c9c9',
    borderRadius: 4,
    height: 42,
    width: '100%',
    color: '#fff',
    fontFamily: 'Raleway, sans-serif',
    fontWeight: 400,
    fontSize: 16,
    lineHeight: 1.4,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  successWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
}
