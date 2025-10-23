import React from 'react'
import { Link } from 'react-router-dom'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import Footer from '../components/footer'
import './contact.css'

const Contact = (props) => {
  return (
    <div className="contact-container1">
      <Helmet>
        <title>Contact - Oxygen Orbis</title>
        <meta property="og:title" content="Contact - Oxygen Orbis" />
      </Helmet>
      <Navigation></Navigation>
      <div className="contact-container2">
        <div className="contact-container3">
          <Script
            html={`<style>
        @keyframes heroReveal {to {opacity: 1;
transform: translateY(0);}}@keyframes revealUp {to {opacity: 1;
transform: translateY(0);}}@keyframes fadeIn {to {opacity: 1;}}
        </style> `}
          ></Script>
        </div>
      </div>
      <div className="contact-container4">
        <div className="contact-container5">
          <Script
            html={`<style>
@media (prefers-reduced-motion: reduce) {
*, *::before, *::after {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}
.hero-video {
  animation: none;
}
}
* {
  transition: background-color var(--animation-duration-standard)
        var(--animation-curve-primary),
      color var(--animation-duration-standard) var(--animation-curve-primary),
      border-color var(--animation-duration-standard)
        var(--animation-curve-primary);
}
button, a, input, textarea {
  transition: background-color var(--animation-duration-fast)
        var(--animation-curve-primary),
      color var(--animation-duration-fast) var(--animation-curve-primary),
      border-color var(--animation-duration-fast) var(--animation-curve-primary),
      transform var(--animation-duration-fast) var(--animation-curve-primary),
      box-shadow var(--animation-duration-fast) var(--animation-curve-primary);
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="contact-container6">
        <div className="contact-container7">
          <Script
            html={`<script defer data-name="contact-page">
(function(){
  // Parallax effect for hero video
  const heroVideo = document.querySelector(".hero-video")
  if (heroVideo) {
    window.addEventListener("scroll", () => {
      const scrolled = window.pageYOffset
      const rate = scrolled * 0.3
      if (scrolled < window.innerHeight) {
        heroVideo.style.transform = \`translateY(\${rate}px)\`
      }
    })
  }

  // Form submission handling
  const contactForm = document.querySelector(".contact-form")
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const submitButton = contactForm.querySelector('button[type="submit"]')
      const originalText = submitButton.innerHTML

      // Show loading state
      submitButton.disabled = true
      submitButton.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 6L9 17l-5-5"/></svg> Sending...'

      // Simulate form submission
      setTimeout(() => {
        submitButton.innerHTML =
          '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 6L9 17l-5-5"/></svg> Request Sent!'

        setTimeout(() => {
          submitButton.disabled = false
          submitButton.innerHTML = originalText
          contactForm.reset()
        }, 2000)
      }, 1500)
    })
  }

  // Newsletter form handling
  const newsletterForm = document.querySelector(".newsletter-form")
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const submitButton = newsletterForm.querySelector('button[type="submit"]')
      const originalText = submitButton.innerHTML

      submitButton.disabled = true
      submitButton.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 6L9 17l-5-5"/></svg> Subscribed!'

      setTimeout(() => {
        submitButton.disabled = false
        submitButton.innerHTML = originalText
        newsletterForm.reset()
      }, 2000)
    })
  }

  // Smooth parallax for map
  const locationMap = document.querySelector(".location-map")
  if (locationMap) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            window.addEventListener("scroll", () => {
              const rect = locationMap.getBoundingClientRect()
              const scrolled = window.pageYOffset
              if (rect.top < window.innerHeight && rect.bottom > 0) {
                const rate = (window.innerHeight - rect.top) * 0.05
                locationMap.style.setProperty("--parallax", \`\${rate}px\`)
              }
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    observer.observe(locationMap)
  }

  // Inquiry type selector interaction
  const inquiryOptions = document.querySelectorAll(
    '.inquiry-option input[type="radio"]'
  )
  inquiryOptions.forEach((option) => {
    option.addEventListener("change", (e) => {
      inquiryOptions.forEach((opt) => {
        opt.setAttribute("aria-checked", opt === e.target ? "true" : "false")
      })
    })
  })

  // Enhanced focus states for accessibility
  const focusableElements = document.querySelectorAll(
    'button, a, input, textarea, [tabindex]:not([tabindex="-1"])'
  )
  focusableElements.forEach((element) => {
    element.addEventListener("focus", () => {
      element.style.transition = "outline-offset 0.2s ease"
    })
  })

  // Scroll reveal for testimonials
  const testimonialCards = document.querySelectorAll(".testimonial-card")
  const testimonialObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = "running"
        }
      })
    },
    { threshold: 0.1 }
  )

  testimonialCards.forEach((card) => {
    testimonialObserver.observe(card)
  })
})()
</script>`}
          ></Script>
        </div>
      </div>
      <section
        id="hero-contact"
        role="region"
        aria-labelledby="hero-heading"
        className="hero-contact"
      >
        <div className="hero-container1">
          <div className="hero-media1">
            <video
              src="https://videos.pexels.com/video-files/10652454/10652454-hd_1920_1080_30fps.mp4"
              loop="true"
              muted="true"
              autoPlay="true"
              playsInline="true"
              className="hero-video1"
            ></video>
            <div className="hero-overlay"></div>
          </div>
          <div className="hero-panel1">
            <div className="hero-eyebrow">
              <span>Contact</span>
            </div>
            <h1 id="hero-heading" className="hero-title">
              {' '}
              Welcome to Oxygen Orbis Resort
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </h1>
            <p className="hero-subtitle">Luxury. Leisure. Lifestyle.</p>
            <p className="hero-description2">
              <span>
                {' '}
                Experience a refined retreat. For reservations, events, or
              </span>
              <br></br>
              <span>
                {' '}
                bespoke stays, our team is ready to assist you.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              Experience Ibadan&apos;s most refined retreat. For reservations,
              events, or bespoke stays, our team is ready to assist you.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <div className="hero-contact-primary">
              <p className="hero-contact-label">
                Contact us now to plan your stay
              </p>
              <a href="tel:+2348060648413">
                <div
                  aria-label="Call or WhatsApp Oxygen Orbis Resort"
                  className="hero-phone-link"
                >
                  <svg
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <span>
                    {' '}
                    +234 806 064 8413
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
              </a>
            </div>
            <div className="hero-quick-actions">
              <a href="#contact-form">
                <div className="btn-primary btn">
                  <span>Send Inquiry</span>
                </div>
              </a>
              <a href="#location-map">
                <div className="btn-outline btn">
                  <span>View Location</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section
        id="contact-form"
        role="region"
        aria-labelledby="form-heading"
        className="contact-form-section"
      >
        <div className="form-container">
          <div className="form-panel">
            <div className="form-header">
              <h2 id="form-heading" className="section-title">
                Inquiry &amp; Contact
              </h2>
              <p className="section-subtitle">
                {' '}
                We&apos;re available to curate your perfect stay. Select an
                inquiry type so our team can respond with tailored options and
                priority service.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
            <form aria-label="Contact inquiry form" className="contact-form">
              <fieldset className="form-fieldset">
                <legend className="form-legend">Contact Details</legend>
                <div className="form-grid">
                  <div className="form-group1">
                    <label htmlFor="full-name" className="form-label">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="full-name"
                      name="full-name"
                      required="true"
                      placeholder="Your name"
                      aria-required="true"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group1">
                    <label htmlFor="phone" className="form-label">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required="true"
                      placeholder="+234..."
                      aria-required="true"
                      className="form-input"
                    />
                  </div>
                </div>
                <div className="form-group1">
                  <label htmlFor="email" className="form-label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required="true"
                    placeholder="your.email@example.com"
                    aria-required="true"
                    className="form-input"
                  />
                </div>
              </fieldset>
              <fieldset className="form-fieldset">
                <legend className="form-legend">Inquiry Type</legend>
                <div
                  role="radiogroup"
                  aria-label="Select inquiry type"
                  className="inquiry-selector"
                >
                  <label className="inquiry-option">
                    <input
                      type="radio"
                      name="inquiry-type"
                      value="booking"
                      checked="true"
                      aria-checked="true"
                    />
                    <span className="contact-inquiry-label1">Booking</span>
                  </label>
                  <label className="inquiry-option">
                    <input
                      type="radio"
                      name="inquiry-type"
                      value="event"
                      aria-checked="false"
                    />
                    <span className="contact-inquiry-label2">Event</span>
                  </label>
                </div>
              </fieldset>
              <fieldset className="form-fieldset">
                <legend className="form-legend">Additional Details</legend>
                <div className="form-grid">
                  <div className="form-group1">
                    <label htmlFor="arrival-date" className="form-label">
                      <span>
                        {' '}
                        Preferred Arrival Date
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                      <span className="contact-form-optional1">(optional)</span>
                    </label>
                    <input
                      type="date"
                      id="arrival-date"
                      name="arrival-date"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group1">
                    <label htmlFor="departure-date" className="form-label">
                      <span>
                        {' '}
                        Preferred Departure Date
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                      <span className="contact-form-optional2">(optional)</span>
                    </label>
                    <input
                      type="date"
                      id="departure-date"
                      name="departure-date"
                      className="form-input"
                    />
                  </div>
                </div>
                <div className="form-group1">
                  <label htmlFor="message" className="form-label">
                    {' '}
                    Message / Special Requests
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required="true"
                    placeholder="Tell us about your inquiry..."
                    aria-required="true"
                    className="form-textarea"
                  ></textarea>
                </div>
                <div className="form-group1">
                  <label htmlFor="referral" className="form-label">
                    <span>
                      {' '}
                      How did you hear about us?
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                    <span className="contact-form-optional3">(optional)</span>
                  </label>
                  <input
                    type="text"
                    id="referral"
                    name="referral"
                    placeholder="Social media, friend, search, etc."
                    className="form-input"
                  />
                </div>
              </fieldset>
              <div className="form-actions">
                <button type="submit" className="btn-primary btn-lg btn">
                  <svg
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11zm7.318-19.539l-10.94 10.939"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <span>
                    {' '}
                    Submit Request
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </button>
              </div>
              <p className="form-consent">
                {' '}
                By submitting you consent to be contacted by Oxygen Orbis
                Resort. Expect a personal response within 12 hours for Booking
                and Events, and within 48 hours for other inquiries.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </form>
          </div>
          <div className="form-aside">
            <div className="aside-card">
              <img
                alt="Elegant resort lounge with sea view"
                src="https://images.pexels.com/photos/2506992/pexels-photo-2506992.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                className="aside-image"
              />
              <div className="aside-overlay">
                <div className="aside-content">
                  <svg
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="aside-icon"
                  >
                    <path
                      d="M12 6v6l4 2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                    <circle r="10" cx="12" cy="12"></circle>
                  </svg>
                  <h3 className="aside-title">Need Immediate Assistance?</h3>
                  <p className="aside-text">
                    Call or WhatsApp for instant support
                  </p>
                  <a href="tel:+2348060648413">
                    <div className="btn-accent btn">
                      <span>
                        {' '}
                        +234 806 064 8413
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="location-map"
        role="region"
        aria-labelledby="location-heading"
        className="location-section"
      >
        <div className="location-container">
          <div className="location-map">
            <img
              alt="Luxury resort location view"
              src="https://images.pexels.com/photos/3201919/pexels-photo-3201919.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
              className="map-placeholder"
            />
            <div className="map-overlay1">
              <svg
                width="48"
                xmlns="http://www.w3.org/2000/svg"
                height="48"
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="map-icon"
              >
                <path
                  d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0zm.894.211v15M9 3.236v15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </div>
          </div>
          <div className="location-info">
            <h2 id="location-heading" className="section-title">
              {' '}
              Location — Ibadan, Nigeria
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </h2>
            <p className="location-description">
              {' '}
              Find us nestled in the calm outskirts of Ibadan, where serene
              landscapes meet effortless luxury. Oxygen Orbis Resort is a short
              drive from the city center, offering tranquil seclusion without
              sacrificing accessibility.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <div className="location-details">
              <div className="location-detail-item">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="detail-icon"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 6v6l4 2"></path>
                    <circle r="10" cx="12" cy="12"></circle>
                  </g>
                </svg>
                <div className="detail-text">
                  <h3 className="detail-title">Opening Hours</h3>
                  <p className="detail-description">
                    {' '}
                    Accommodation: Open 24/7. Facility hours vary by service.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </div>
              <div className="location-detail-item">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="detail-icon"
                >
                  <path
                    d="m3 11l19-9l-9 19l-2-8z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                <div className="detail-text">
                  <h3 className="detail-title">Directions &amp; Access</h3>
                  <p className="detail-description">
                    {' '}
                    By Car: 30–45 minutes from Ibadan city center. Private valet
                    and guest parking available.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </div>
              <div className="location-detail-item">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="detail-icon"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M8 2v4m8-4v4"></path>
                    <rect x="3" y="4" rx="2" width="18" height="18"></rect>
                    <path d="M3 10h18"></path>
                  </g>
                </svg>
                <div className="detail-text">
                  <h3 className="detail-title">Airport Transfer</h3>
                  <p className="detail-description">
                    <span>
                      {' '}
                      45 minutes from Ibadan Airport. We arrange pickups on
                      request.
                    </span>
                    <br></br>
                    <span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                    45–60 minutes from Lagos Airport. We arrange complimentary
                    pickups for suites.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </div>
            </div>
            <div className="location-actions">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer noopener"
              >
                <div
                  rel="noopener"
                  target="_blank"
                  aria-label="Get directions to Oxygen Orbis Resort"
                  className="btn-primary btn"
                >
                  <svg
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="m3 11l19-9l-9 19l-2-8z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <span>
                    {' '}
                    Get Directions
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
              </a>
              <a href="tel:+2348060648413">
                <div className="btn-outline btn">
                  <span>
                    {' '}
                    Call for Assistance
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
              </a>
            </div>
            <p className="location-note">
              {' '}
              All guest transport and concierge services follow strict safety
              protocols. For group transfers and event logistics, contact our
              Events team.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
        </div>
      </section>
      <section
        id="direct-contacts"
        role="region"
        aria-labelledby="contacts-heading"
        className="contacts-section"
      >
        <div className="contacts-container">
          <div className="contact-card contact-card--primary">
            <div className="card-icon-wrapper">
              <svg
                width="32"
                xmlns="http://www.w3.org/2000/svg"
                height="32"
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="card-icon1"
              >
                <path
                  d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </div>
            <h3 className="card-title">Call or WhatsApp</h3>
            <p className="card-description">
              {' '}
              Immediate assistance for bookings, VIP requests, and event
              enquiries. Speak directly with our guest relations team for
              personalised support and real-time availability.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <a href="tel:+2348060648413">
              <div className="card-phone">
                <span>+234 806 064 8413</span>
              </div>
            </a>
            <div className="card-actions">
              <a href="tel:+2348060648413">
                <div
                  aria-label="Call Oxygen Orbis Resort"
                  className="btn-primary btn"
                >
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <span>
                    {' '}
                    Call Now
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
              </a>
              <a
                href="https://wa.me/2348060648413"
                target="_blank"
                rel="noreferrer noopener"
              >
                <div
                  rel="noopener"
                  target="_blank"
                  aria-label="Message on WhatsApp"
                  className="btn-secondary btn"
                >
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <span>
                    {' '}
                    WhatsApp
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
              </a>
            </div>
          </div>
          <div className="contact-card">
            <div className="card-icon-wrapper">
              <svg
                width="32"
                xmlns="http://www.w3.org/2000/svg"
                height="32"
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="card-icon1"
              >
                <g
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                  <rect x="2" y="4" rx="2" width="20" height="16"></rect>
                </g>
              </svg>
            </div>
            <h3 className="card-title">Email Reservations</h3>
            <p className="card-description">
              {' '}
              Email our reservations team for detailed requests, group bookings,
              press, or partnerships. Expect a refined, timely response from our
              concierge specialists.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <a href="mailto:bookings.oxygenorbis@gmail.com?subject=">
              <div className="card-email">
                <span>
                  {' '}
                  bookings.oxygenorbis@gmail.com
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </div>
            </a>
            <div className="card-actions">
              <a href="mailto:bookings.oxygenorbis@gmail.com?subject=">
                <div
                  aria-label="Email reservations"
                  className="btn-primary btn"
                >
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                      <rect x="2" y="4" rx="2" width="20" height="16"></rect>
                    </g>
                  </svg>
                  <span>
                    {' '}
                    Send Email
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
              </a>
            </div>
            <p className="card-note">
              {' '}
              Premium service available 24/7 for accommodation. Facility hours
              vary by service.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
        </div>
      </section>
      <section
        id="newsletter-social"
        role="region"
        aria-labelledby="newsletter-heading"
        className="newsletter-section"
      >
        <div className="newsletter-container">
          <div className="newsletter-card">
            <h2 id="newsletter-heading" className="newsletter-title">
              Stay in the Loop
            </h2>
            <p className="newsletter-description">
              {' '}
              Curated stories, exclusive offers, and early access to events.
              Join the Oxygen Orbis newsletter for refined escapes, seasonal
              packages, and dining previews delivered to your inbox.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <form aria-label="Newsletter signup" className="newsletter-form">
              <div className="form-group1">
                <label htmlFor="newsletter-email" className="visually-hidden1">
                  {' '}
                  Email address
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </label>
                <input
                  type="email"
                  id="newsletter-email"
                  name="newsletter-email"
                  required="true"
                  aria-label="Email address for newsletter"
                  placeholder="Enter your email"
                  aria-required="true"
                  className="newsletter-input"
                />
              </div>
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="btn-primary btn"
              >
                <svg
                  width="18"
                  xmlns="http://www.w3.org/2000/svg"
                  height="18"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11zm7.318-19.539l-10.94 10.939"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                <span>
                  {' '}
                  Subscribe
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </button>
            </form>
          </div>
          <div className="social-panel">
            <h3 className="social-title">Follow Our Living Moments</h3>
            <p className="social-description">
              {' '}
              Discover behind‑the‑scenes dining, wellness rituals, and nightlife
              highlights.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <div className="social-grid">
              <a
                href="https://instagram.com/oxygenorbis"
                target="_blank"
                rel="noreferrer noopener"
              >
                <div
                  rel="noopener"
                  target="_blank"
                  aria-label="Follow us on Instagram"
                  className="social-tile"
                >
                  <svg
                    fill="none"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect
                      x="2"
                      y="2"
                      rx="5"
                      ry="5"
                      width="20"
                      height="20"
                    ></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                  </svg>
                  <span className="social-label">Instagram</span>
                </div>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer noopener"
              >
                <div
                  rel="noopener"
                  target="_blank"
                  aria-label="Follow us on Facebook"
                  className="social-tile"
                >
                  <svg
                    fill="none"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                  <span className="social-label">Facebook</span>
                </div>
              </a>
              <a
                href="https://tiktok.com/@oxygenorbis"
                target="_blank"
                rel="noreferrer noopener"
              >
                <div
                  rel="noopener"
                  target="_blank"
                  aria-label="Follow us on TikTok"
                  className="social-tile"
                >
                  <svg
                    fill="none"
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
                  </svg>
                  <span className="social-label">TikTok</span>
                </div>
              </a>
            </div>
            <div className="quick-links2">
              <h4 className="quick-links-title1">Quick Links</h4>
              <nav aria-label="Quick navigation" className="quick-links-nav">
                <Link to="/">
                  <div className="contact-quick-link1 quick-link1">
                    <span>Home</span>
                  </div>
                </Link>
                <Link to="/rooms-booking">
                  <div className="contact-quick-link2 quick-link1">
                    <span>Rooms &amp; Booking</span>
                  </div>
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </section>
      <section
        id="testimonials"
        role="region"
        aria-labelledby="testimonials-heading"
        className="testimonials-section"
      >
        <div className="testimonials-container">
          <div className="testimonials-header">
            <h2 id="testimonials-heading" className="section-title">
              {' '}
              Experiences That Speak for Themselves
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </h2>
            <p className="section-subtitle">
              {' '}
              Refined moments shared by our distinguished guests
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
          <div className="testimonials-grid">
            <article className="testimonial-card1 testimonial-card--featured">
              <div className="testimonial-content">
                <svg
                  width="40"
                  xmlns="http://www.w3.org/2000/svg"
                  height="40"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="quote-icon"
                >
                  <path
                    d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                <blockquote className="testimonial-quote">
                  {' '}
                  An impeccable stay — flawless service, sumptuous rooms, and a
                  pool that felt like our private oasis. Already planning our
                  return.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </blockquote>
                <cite className="testimonial-author">T. Adebayo, Lagos</cite>
              </div>
              <img
                alt="Luxury hotel room experience"
                src="https://images.pexels.com/photos/3771838/pexels-photo-3771838.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                className="testimonial-image"
              />
            </article>
            <article className="testimonial-card1">
              <div className="testimonial-content">
                <blockquote className="testimonial-quote">
                  {' '}
                  Macfoster&apos;s tasting menu was a revelation. Elegant
                  plating, bold flavors and a wine list that rivals any city
                  restaurant.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </blockquote>
                <cite className="testimonial-author">Sarah M., Abuja</cite>
              </div>
            </article>
            <article className="testimonial-card1">
              <div className="testimonial-content">
                <blockquote className="testimonial-quote">
                  {' '}
                  The spa therapists were world-class. I left lighter, calmer
                  and completely restored — true luxury without pretension.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </blockquote>
                <cite className="testimonial-author">Daniel O., London</cite>
              </div>
            </article>
            <article className="testimonial-card1">
              <div className="testimonial-content">
                <blockquote className="testimonial-quote">
                  {' '}
                  Vibrant nights at Castle Rock — great DJs, exceptional crowd
                  and VIP treatment that made our birthday unforgettable.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </blockquote>
                <cite className="testimonial-author">L. Eze, Ibadan</cite>
              </div>
            </article>
            <article className="testimonial-card1">
              <div className="testimonial-content">
                <blockquote className="testimonial-quote">
                  {' '}
                  Perfect for family time. The tea garden and Animal Spot kept
                  the kids delighted while we relaxed by the pool.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </blockquote>
                <cite className="testimonial-author">
                  M. &amp; K. Johnson, Port Harcourt
                </cite>
              </div>
            </article>
            <article className="testimonial-card1">
              <div className="testimonial-content">
                <blockquote className="testimonial-quote">
                  {' '}
                  Seamless booking, attentive staff, and a cinematic setting —
                  Oxygen Orbis is Ibadan&apos;s finest address for leisure and
                  style.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </blockquote>
                <cite className="testimonial-author">Priya N., Lagos</cite>
              </div>
            </article>
          </div>
        </div>
      </section>
      <Footer></Footer>
    </div>
  )
}

export default Contact
