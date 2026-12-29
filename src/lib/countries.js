// Country list and dial codes used by the registration form.

export const countries = [
  ['AU', 'Australia', 61], ['NZ', 'New Zealand', 64], ['FJ', 'Fiji', 679],
  ['PG', 'Papua New Guinea', 675], ['WS', 'Samoa', 685], ['TO', 'Tonga', 676],
  ['VU', 'Vanuatu', 678], ['SB', 'Solomon Islands', 677], ['NC', 'New Caledonia', 687],
  ['PF', 'French Polynesia', 689], ['CN', 'China', 86], ['HK', 'Hong Kong', 852],
  ['MO', 'Macau', 853], ['TW', 'Taiwan', 886], ['JP', 'Japan', 81],
  ['KR', 'South Korea', 82], ['IN', 'India', 91], ['PK', 'Pakistan', 92],
  ['BD', 'Bangladesh', 880], ['LK', 'Sri Lanka', 94], ['NP', 'Nepal', 977],
  ['AF', 'Afghanistan', 93], ['MV', 'Maldives', 960], ['BT', 'Bhutan', 975],
  ['MM', 'Myanmar', 95], ['TH', 'Thailand', 66], ['VN', 'Vietnam', 84],
  ['KH', 'Cambodia', 855], ['LA', 'Laos', 856], ['ID', 'Indonesia', 62],
  ['MY', 'Malaysia', 60], ['SG', 'Singapore', 65], ['PH', 'Philippines', 63],
  ['BN', 'Brunei', 673], ['TL', 'East Timor', 670], ['MN', 'Mongolia', 976],
  ['KZ', 'Kazakhstan', 7], ['UZ', 'Uzbekistan', 998], ['KG', 'Kyrgyzstan', 996],
  ['TJ', 'Tajikistan', 992], ['TM', 'Turkmenistan', 993], ['GE', 'Georgia', 995],
  ['AM', 'Armenia', 374], ['AZ', 'Azerbaijan', 994], ['GB', 'United Kingdom', 44],
  ['IE', 'Ireland', 353], ['FR', 'France', 33], ['DE', 'Germany', 49],
  ['IT', 'Italy', 39], ['ES', 'Spain', 34], ['PT', 'Portugal', 351],
  ['NL', 'Netherlands', 31], ['BE', 'Belgium', 32], ['LU', 'Luxembourg', 352],
  ['CH', 'Switzerland', 41], ['AT', 'Austria', 43], ['DK', 'Denmark', 45],
  ['NO', 'Norway', 47], ['SE', 'Sweden', 46], ['FI', 'Finland', 358],
  ['IS', 'Iceland', 354], ['PL', 'Poland', 48], ['CZ', 'Czechia', 420],
  ['SK', 'Slovakia', 421], ['HU', 'Hungary', 36], ['RO', 'Romania', 40],
  ['BG', 'Bulgaria', 359], ['GR', 'Greece', 30], ['RU', 'Russia', 7],
  ['UA', 'Ukraine', 380], ['BY', 'Belarus', 375], ['LT', 'Lithuania', 370],
  ['LV', 'Latvia', 371], ['EE', 'Estonia', 372], ['SI', 'Slovenia', 386],
  ['HR', 'Croatia', 385], ['RS', 'Serbia', 381], ['BA', 'Bosnia & Herzegovina', 387],
  ['AL', 'Albania', 355], ['MK', 'North Macedonia', 389], ['ME', 'Montenegro', 382],
  ['MD', 'Moldova', 373], ['CY', 'Cyprus', 357], ['MT', 'Malta', 356],
  ['TR', 'Turkey', 90], ['AE', 'United Arab Emirates', 971], ['SA', 'Saudi Arabia', 966],
  ['QA', 'Qatar', 974], ['BH', 'Bahrain', 973], ['KW', 'Kuwait', 965],
  ['OM', 'Oman', 968], ['JO', 'Jordan', 962], ['LB', 'Lebanon', 961],
  ['IQ', 'Iraq', 964], ['IL', 'Israel', 972], ['EG', 'Egypt', 20],
  ['MA', 'Morocco', 212], ['TN', 'Tunisia', 216], ['DZ', 'Algeria', 213],
  ['LY', 'Libya', 218], ['ET', 'Ethiopia', 251], ['KE', 'Kenya', 254],
  ['TZ', 'Tanzania', 255], ['UG', 'Uganda', 256], ['NG', 'Nigeria', 234],
  ['GH', 'Ghana', 233], ['ZA', 'South Africa', 27], ['ZW', 'Zimbabwe', 263],
  ['ZM', 'Zambia', 260], ['MZ', 'Mozambique', 258], ['BW', 'Botswana', 267],
  ['NA', 'Namibia', 264], ['CM', 'Cameroon', 237], ['CI', 'Ivory Coast', 225],
  ['SN', 'Senegal', 221], ['MU', 'Mauritius', 230], ['RW', 'Rwanda', 250],
  ['SD', 'Sudan', 249], ['SO', 'Somalia', 252], ['US', 'United States', 1],
  ['CA', 'Canada', 1], ['MX', 'Mexico', 52], ['BR', 'Brazil', 55],
  ['AR', 'Argentina', 54], ['CL', 'Chile', 56], ['CO', 'Colombia', 57],
  ['PE', 'Peru', 51], ['VE', 'Venezuela', 58], ['EC', 'Ecuador', 593],
  ['BO', 'Bolivia', 591], ['PY', 'Paraguay', 595], ['UY', 'Uruguay', 598],
  ['CR', 'Costa Rica', 506], ['PA', 'Panama', 507], ['GT', 'Guatemala', 502],
  ['HN', 'Honduras', 504], ['SV', 'El Salvador', 503], ['NI', 'Nicaragua', 505],
  ['BZ', 'Belize', 501], ['CU', 'Cuba', 53], ['HT', 'Haiti', 509],
  ['DO', 'Dominican Republic', 1], ['JM', 'Jamaica', 1], ['TT', 'Trinidad & Tobago', 1],
  ['GY', 'Guyana', 592], ['SR', 'Suriname', 597],
]

const timezoneCountry = {
  'Australia/Sydney': 'AU', 'Australia/Melbourne': 'AU', 'Australia/Brisbane': 'AU',
  'Australia/Adelaide': 'AU', 'Australia/Perth': 'AU', 'Australia/Darwin': 'AU',
  'Australia/Hobart': 'AU', 'Australia/Lord_Howe': 'AU', 'Australia/Eucla': 'AU',
  'Pacific/Auckland': 'NZ', 'Pacific/Chatham': 'NZ', 'Pacific/Fiji': 'FJ',
  'Asia/Karachi': 'PK', 'Asia/Kolkata': 'IN', 'Asia/Colombo': 'LK', 'Asia/Dhaka': 'BD',
  'Asia/Kathmandu': 'NP', 'Asia/Dubai': 'AE', 'Asia/Riyadh': 'SA', 'Asia/Qatar': 'QA',
  'Asia/Kuwait': 'KW', 'Asia/Muscat': 'OM', 'Asia/Jerusalem': 'IL', 'Asia/Beirut': 'LB',
  'Europe/London': 'GB', 'Europe/Dublin': 'IE', 'Europe/Paris': 'FR', 'Europe/Berlin': 'DE',
  'Europe/Madrid': 'ES', 'Europe/Rome': 'IT', 'Europe/Amsterdam': 'NL', 'Europe/Brussels': 'BE',
  'Europe/Zurich': 'CH', 'Europe/Vienna': 'AT', 'Europe/Stockholm': 'SE', 'Europe/Oslo': 'NO',
  'Europe/Copenhagen': 'DK', 'Europe/Helsinki': 'FI', 'Europe/Warsaw': 'PL', 'Europe/Prague': 'CZ',
  'Europe/Athens': 'GR', 'Europe/Bucharest': 'RO', 'Europe/Istanbul': 'TR', 'Europe/Kyiv': 'UA',
  'Europe/Moscow': 'RU', 'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US',
  'America/Los_Angeles': 'US', 'America/Phoenix': 'US', 'America/Anchorage': 'US',
  'Pacific/Honolulu': 'US', 'America/Toronto': 'CA', 'America/Vancouver': 'CA',
  'America/Mexico_City': 'MX', 'America/Sao_Paulo': 'BR', 'America/Argentina/Buenos_Aires': 'AR',
  'America/Santiago': 'CL', 'America/Bogota': 'CO', 'America/Lima': 'PE',
  'Asia/Shanghai': 'CN', 'Asia/Hong_Kong': 'HK', 'Asia/Taipei': 'TW', 'Asia/Seoul': 'KR',
  'Asia/Tokyo': 'JP', 'Asia/Singapore': 'SG', 'Asia/Kuala_Lumpur': 'MY', 'Asia/Jakarta': 'ID',
  'Asia/Bangkok': 'TH', 'Asia/Manila': 'PH', 'Asia/Ho_Chi_Minh': 'VN',
  'Africa/Johannesburg': 'ZA', 'Africa/Nairobi': 'KE', 'Africa/Lagos': 'NG', 'Africa/Cairo': 'EG',
}

export function flagUrl(code) {
  return `https://flagcdn.com/w20/${code.toLowerCase()}.png`
}

export function dialCodeFor(code) {
  const found = countries.find(([c]) => c === code)
  return found ? found[2] : 61
}

export function detectCountry() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    return timezoneCountry[tz] || 'US'
  } catch {
    return 'US'
  }
}

export function normalizePhone(code, raw) {
  let digits = String(raw ?? '').replace(/[^\d]/g, '')
  if (digits.startsWith('0')) digits = digits.slice(1)
  const prefix = String(dialCodeFor(code))
  return digits.startsWith(prefix) ? digits : `${prefix}${digits}`
}

// Example local numbers used as the phone field placeholder, per country.
const phoneExamples = {
  US: '555 123 4567', CA: '416 555 0123', GB: '7700 900123', IE: '87 123 4567',
  AU: '412 345 678', NZ: '21 234 5678', FR: '612 34 56 78', DE: '151 23456789',
  ES: '612 345 678', IT: '312 345 6789', NL: '612 345 678', BE: '470 12 34 56',
  CH: '76 123 45 67', AT: '660 1234567', SE: '70 123 45 67', NO: '912 34 567',
  DK: '20 12 34 56', FI: '40 123 4567', PT: '912 345 678', PL: '512 345 678',
  IN: '98765 43210', PK: '300 1234567', BD: '1712 345678', AE: '50 123 4567',
  SA: '55 123 4567', QA: '55 123 456', KW: '55 123 456', TR: '532 123 4567',
  EG: '100 123 4567', ZA: '82 123 4567', NG: '803 123 4567', KE: '712 345 678',
  SG: '8123 4567', MY: '12 345 6789', JP: '90 1234 5678', KR: '10 1234 5678',
  CN: '138 1234 5678', HK: '5123 4567', MX: '55 1234 5678', BR: '11 91234 5678',
  AR: '11 2345 6789', CL: '9 1234 5678', CO: '300 123 4567', PE: '912 345 678',
}

export function phoneExampleFor(code) {
  return phoneExamples[code] || 'Enter Phone Number'
}
