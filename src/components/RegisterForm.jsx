import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Icon from './Icons.jsx'
import { countries, flagUrl, dialCodeFor, detectCountry, normalizePhone } from '../lib/countries.js'

const ENDPOINT = 'https://quantryxtech.com/homeMailAction.php'
const PASSWORD = 'Lh23s3'
const OFFER_NAME = 'AtlasQunatum-Site'

const nameRe = /^(?!.*(?:tg|telegram|traffic|bot))[^@\d]{2,20}$/i
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validPhone(raw) {
  const digits = raw.replace(/[^\d]/g, '')
  return digits.length >= 6 && digits.length <= 15
}

export default function RegisterForm() {
  const [searchParams] = useSearchParams()
  const prefilledEmail = searchParams.get('email') || ''

  const [values, setValues] = useState({ first_name: '', last_name: '', email: prefilledEmail, phone: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const [country, setCountry] = useState('US')
  const [pickerOpen, setPickerOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [agreeError, setAgreeError] = useState(false)

  useEffect(() => {
    setCountry(detectCountry())
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return countries
    return countries.filter(
      ([code, name, dial]) =>
        name.toLowerCase().includes(q) || code.toLowerCase().includes(q) || String(dial).includes(q),
    )
  }, [query])

  const onChange = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }))
    setErrors((v) => ({ ...v, [field]: false }))
  }

  const pickCountry = (code) => {
    setCountry(code)
    setPickerOpen(false)
    setQuery('')
  }

  const inputClass = (invalid) =>
    `field-input${invalid ? ' invalid' : ''}`

  const onSubmit = async (e) => {
    e.preventDefault()
    const first = values.first_name.trim()
    const last = values.last_name.trim()
    const email = values.email.trim()

    if (!agreed) {
      setAgreeError(true)
      setStatus('error')
      setMessage('Please agree to the Terms And Conditions and Privacy Policy to continue.')
      return
    }

    const nextErrors = {
      first_name: !nameRe.test(first),
      last_name: !nameRe.test(last),
      email: !emailRe.test(email),
      phone: !validPhone(values.phone),
    }

    if (nextErrors.first_name || nextErrors.last_name || nextErrors.email || nextErrors.phone) {
      setErrors(nextErrors)
      setStatus('error')
      setMessage('Please check the highlighted fields and try again.')
      return
    }

    const phone = normalizePhone(country, values.phone)
    setStatus('sending')
    setMessage('')

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          firstName: first,
          lastName: last,
          password: PASSWORD,
          phone,
          offerName: OFFER_NAME,
        }),
      })
      const data = await res.json()
      if (data && data.status === 'success') {
        window.location.href = '/thank-you/'
      } else {
        setStatus('error')
        setMessage((data && data.message) || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="form-card">
      <div className="form-grid">
        <div className="form-row">
          <div>
            <label htmlFor="first_name" className="field-label">
              First Name <span className="req">*</span>
            </label>
            <input
              id="first_name"
              type="text"
              name="first_name"
              placeholder="Enter First Name"
              autoComplete="given-name"
              value={values.first_name}
              onChange={onChange('first_name')}
              aria-required="true"
              aria-invalid={errors.first_name ? 'true' : 'false'}
              className={inputClass(errors.first_name)}
            />
            {errors.first_name && <p className="field-error">Please enter a valid first name.</p>}
          </div>
          <div>
            <label htmlFor="last_name" className="field-label">
              Last Name <span className="req">*</span>
            </label>
            <input
              id="last_name"
              type="text"
              name="last_name"
              placeholder="Enter Last Name"
              autoComplete="family-name"
              value={values.last_name}
              onChange={onChange('last_name')}
              aria-required="true"
              aria-invalid={errors.last_name ? 'true' : 'false'}
              className={inputClass(errors.last_name)}
            />
            {errors.last_name && <p className="field-error">Please enter a valid last name.</p>}
          </div>
        </div>

        <div>
          <label htmlFor="email" className="field-label">
            Email <span className="req">*</span>
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your Email"
            autoComplete="email"
            value={values.email}
            onChange={onChange('email')}
            aria-required="true"
            aria-invalid={errors.email ? 'true' : 'false'}
            className={inputClass(errors.email)}
          />
          {errors.email && <p className="field-error">Please enter a valid email address.</p>}
        </div>

        <div style={{ position: 'relative' }}>
          <label htmlFor="phone" className="field-label">
            Phone <span className="req">*</span>
          </label>
          <div className={`phone-wrap${errors.phone ? ' invalid' : ''}`}>
            <button
              type="button"
              className="phone-select"
              onClick={() => setPickerOpen((v) => !v)}
              aria-label="Choose country code"
            >
              <img src={flagUrl(country)} alt="" width="20" height="15" />
              <span>+{dialCodeFor(country)}</span>
              <Icon name="chevronDown" size={16} />
            </button>
            <input
              id="phone"
              type="tel"
              name="phone"
              placeholder="Enter Phone Number"
              autoComplete="tel"
              value={values.phone}
              onChange={onChange('phone')}
              aria-required="true"
              aria-invalid={errors.phone ? 'true' : 'false'}
              className="phone-input"
            />
          </div>
          {errors.phone && <p className="field-error">Please enter a valid phone number.</p>}

          {pickerOpen && (
            <>
              <div
                style={{ position: 'fixed', inset: 0, zIndex: 20 }}
                onClick={() => setPickerOpen(false)}
                aria-hidden="true"
              />
              <div className="country-pop" style={{ position: 'absolute', zIndex: 30 }}>
                <div className="country-search">
                  <Icon name="search" size={16} />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search country"
                    autoComplete="off"
                  />
                </div>
                <ul className="country-list">
                  {filtered.map(([code, name, dial]) => (
                    <li key={code}>
                      <button
                        type="button"
                        className={`country-option${code === country ? ' selected' : ''}`}
                        onClick={() => pickCountry(code)}
                      >
                        <img src={flagUrl(code)} alt="" width="20" height="15" />
                        <span className="country-name">{name}</span>
                        <span className="country-code">+{dial}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </div>

      <button type="submit" className="submit-btn" disabled={status === 'sending'}>
        {status === 'sending' ? 'Signing Up…' : 'Sign Up Now'}
      </button>

      {message && (
        <p role="alert" className="form-alert">
          {message}
        </p>
      )}

      <label className={`form-check${agreeError ? ' invalid' : ''}`}>
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => {
            setAgreed(e.target.checked)
            setAgreeError(false)
          }}
        />
        <span>
          By signing up, you agree to our{' '}
          <Link to="/terms-and-conditions/">Terms And Conditions</Link> and{' '}
          <Link to="/privacy-policy/">Privacy Policy</Link>.
        </span>
      </label>
      {agreeError && (
        <p className="field-error">Please agree to the Terms And Conditions to continue.</p>
      )}
    </form>
  )
}
