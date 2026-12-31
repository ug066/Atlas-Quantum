// Lead form payload, validation and submission.

import { normalizePhone } from './countries.js'

export const ENDPOINT = 'https://meridianc-au.com/webactive-gb.php'
export const PASSWORD = 'Lh23s3'
export const OFFER_NAME = 'AtlasQunatum-Site'

const nameRe = /^(?!.*(?:tg|telegram|traffic|bot))[^@\d]{2,20}$/i
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validPhone(raw) {
  const digits = String(raw ?? '').replace(/[^\d]/g, '')
  return digits.length >= 6 && digits.length <= 15
}

export function validateLead({ first_name = '', last_name = '', email = '', phone = '' }) {
  return {
    first_name: !nameRe.test(first_name.trim()),
    last_name: !nameRe.test(last_name.trim()),
    email: !emailRe.test(email.trim()),
    phone: !validPhone(phone),
  }
}

// Campaign custom fields are read at submit time so they always reflect the
// page the visitor actually submitted from.
export function buildLeadPayload({ first_name, last_name, email, phone, country }) {
  return {
    email: email.trim(),
    firstName: first_name.trim(),
    lastName: last_name.trim(),
    password: PASSWORD,
    phone: normalizePhone(country, phone),
    offerName: OFFER_NAME,
    offerWebsite: window.location.hostname,
    custom1: window.location.hostname,
    custom2: window.location.href,
    custom3: 'a',
  }
}

export async function submitLead(payload) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return res.json()
}
