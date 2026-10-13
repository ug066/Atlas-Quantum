import { useState } from 'react'

export default function FaqList({ items }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="faq-list">
      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div className="faq-item" key={item.q}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
            >
              <span>{item.q}</span>
              <span className="faq-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  {isOpen ? <path d="M5 12h14" /> : <path d="M12 5v14M5 12h14" />}
                </svg>
              </span>
            </button>
            {isOpen && <div className="faq-answer">{item.a}</div>}
          </div>
        )
      })}
    </div>
  )
}
