import React from 'react'
import { Link } from 'react-router-dom'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import Footer from '../components/footer'
import './dining-lounge.css'

const DiningLounge = (props) => {
  return (
    <div className="dining-lounge-container10">
      <Helmet>
        <title>Dining-Lounge - Oxygen Orbis</title>
        <meta property="og:title" content="Dining-Lounge - Oxygen Orbis" />
      </Helmet>
      <Navigation></Navigation>
      <div className="dining-lounge-container11">
        <div className="dining-lounge-container12">
          <Script
            html={`<style>
        @keyframes hero-panel-reveal {from {opacity: 0;
transform: translateY(8px);}}@keyframes hero-text-fade {from {opacity: 0;
transform: translateY(8px);}}@keyframes hero-cta-slide {from {opacity: 0;
transform: translateY(6px);}}@keyframes hero-image-scale {from {opacity: 0;
transform: scale(0.95);}}
        </style> `}
          ></Script>
        </div>
      </div>
      <div className="dining-lounge-container13">
        <div className="dining-lounge-container14">
          <Script
            html={`<style>
#hero {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 100vh;
  padding: var(--spacing-4xl);
  overflow: hidden;
}
#hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 1;
}
@media (max-width: 767px) {
#hero {
  padding: var(--spacing-2xl) var(--spacing-md);
}
}
#ambience {
  padding: var(--section-gap) var(--spacing-2xl);
  background: var(--color-surface);
}
@media (max-width: 767px) {
#ambience {
  padding: var(--spacing-3xl) var(--spacing-md);
}
}
#menus {
  padding: var(--section-gap) var(--spacing-2xl);
  background: var(--color-backplate);
}
@media (max-width: 767px) {
#menus {
  padding: var(--spacing-3xl) var(--spacing-md);
}
}
#reserve {
  padding: var(--section-gap) var(--spacing-2xl);
  background: var(--color-surface);
}
@media (max-width: 767px) {
#reserve {
  padding: var(--spacing-3xl) var(--spacing-md);
}
}
#signature-dishes {
  padding: var(--section-gap) var(--spacing-2xl);
  background: var(--color-backplate);
}
@media (max-width: 767px) {
#signature-dishes {
  padding: var(--spacing-3xl) var(--spacing-md);
}
}
#castle-rock {
  padding: var(--section-gap) var(--spacing-2xl);
  background: var(--color-surface);
}
@media (max-width: 767px) {
#castle-rock {
  padding: var(--spacing-3xl) var(--spacing-md);
}
}
@media (prefers-reduced-motion: reduce) {
*, *::before, *::after {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}
.ambience-media img, .menu-card-media img, .signature-card-media img {
  transform: none !important;
}
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="dining-lounge-container15">
        <div className="dining-lounge-container16">
          <Script
            html={`<script defer data-name="dining-lounge-interactions">
(function(){
  // Parallax effect for ambience media
  const ambienceImg = document.getElementById("ambience-img")
  if (ambienceImg) {
    let ticking = false
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = ambienceImg.getBoundingClientRect()
          const scrolled = window.pageYOffset
          const rate = scrolled * 0.03
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            ambienceImg.style.transform = \`translateY(\${rate}px)\`
          }
          ticking = false
        })
        ticking = true
      }
    })
  }

  // Venue tabs functionality
  const venueTabs = document.querySelectorAll(".venue-tab")
  const venueImage = document.getElementById("venue-image")
  const venueImages = {
    macfoster:
      "https://images.pexels.com/photos/17240968/pexels-photo-17240968.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    castle:
      "https://images.pexels.com/photos/18408870/pexels-photo-18408870.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  }

  venueTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      venueTabs.forEach((t) => {
        t.classList.remove("active")
        t.setAttribute("aria-selected", "false")
      })
      tab.classList.add("active")
      tab.setAttribute("aria-selected", "true")

      const venue = tab.id.includes("macfoster") ? "macfoster" : "castle"
      if (venueImage) {
        venueImage.style.opacity = "0"
        setTimeout(() => {
          venueImage.src = venueImages[venue]
          venueImage.style.opacity = "1"
        }, 150)
      }
    })
  })

  // Castle Rock day/night toggle
  const timeBtns = document.querySelectorAll(".time-btn")
  const dayImage = document.getElementById("castle-day")
  const nightImage = document.getElementById("castle-night")

  timeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const timeMode = btn.getAttribute("data-time")

      timeBtns.forEach((b) => {
        b.classList.remove("active")
      })
      btn.classList.add("active")

      if (timeMode === "night") {
        nightImage.classList.add("active")
      } else {
        nightImage.classList.remove("active")
      }
    })
  })

  // Form validation
  const reserveForm = document.querySelector(".reservation-form")
  if (reserveForm) {
    reserveForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const formData = new FormData(reserveForm)
      const data = Object.fromEntries(formData.entries())

      console.log("Reservation submitted:", data)
      alert(
        "Thank you for your reservation! Our concierge team will confirm within 30 minutes."
      )

      reserveForm.reset()
    })
  }

  // Scroll-triggered animations
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  }

  const fadeElements = document.querySelectorAll(
    ".signature-card, .cocktail-item, .menu-card"
  )

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "0"
        entry.target.style.transform = "translateY(20px)"

        setTimeout(() => {
          entry.target.style.transition = \`opacity \${getComputedStyle(
            document.documentElement
          ).getPropertyValue(
            "--animation-duration-slow"
          )}, transform \${getComputedStyle(
            document.documentElement
          ).getPropertyValue("--animation-duration-slow")} \${getComputedStyle(
            document.documentElement
          ).getPropertyValue("--animation-curve-primary")}\`
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
        }, 50)

        fadeObserver.unobserve(entry.target)
      }
    })
  }, observerOptions)

  fadeElements.forEach((el) => fadeObserver.observe(el))
})()
</script>`}
          ></Script>
        </div>
      </div>
      <section id="hero" aria-labelledby="hero-title">
        <video
          id="hero-video"
          src="https://videos.pexels.com/video-files/15921995/15921995-hd_1280_720_25fps.mp4"
          loop="true"
          muted="true"
          autoPlay="true"
          playsInline="true"
        ></video>
        <div className="hero-scrim"></div>
        <div className="hero-panel">
          <div className="hero-content">
            <h1 id="hero-title" className="hero-title">
              {' '}
              Macfoster Fine Dining &amp; Castle Rock Lounge
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </h1>
            <p className="hero-subtitle">Culinary Theatre in Every Moment</p>
            <p className="hero-description">
              {' '}
              An immersive introduction to Ibadan&apos;s most refined dining
              destinations: Macfoster&apos;s artful tasting menus and Castle
              Rock&apos;s transformative lounge experience. Expect meticulous
              plating, curated wine pairings, and an atmosphere that shifts from
              serene sophistication to electrifying nightlife.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <div className="hero-cta-group">
              <Link
                to="/menu"
                aria-label="View our curated menus"
                className="dining-lounge-btn10 btn-primary btn"
              >
                {' '}
                View Menus
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </Link>
              <a
                href="tel:+2348060648413"
                aria-label="Reserve your table now"
                className="dining-lounge-btn11 btn-secondary btn"
              >
                {' '}
                Reserve a Table
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </a>
            </div>
          </div>
          <div className="hero-image">
            <img
              alt="Elegant dining scene with gourmet meal and wine"
              src="https://images.pexels.com/photos/2566037/pexels-photo-2566037.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
            <div className="hero-badge">
              <svg
                width="20"
                xmlns="http://www.w3.org/2000/svg"
                height="20"
                viewBox="0 0 24 24"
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
              <span>Luxury Dining</span>
            </div>
          </div>
        </div>
      </section>
      <section id="ambience" aria-labelledby="ambience-title">
        <div className="ambience-container">
          <div className="ambience-media">
            <img
              id="ambience-img"
              alt="Luxurious restaurant interior with ambient lighting"
              src="https://images.pexels.com/photos/17109123/pexels-photo-17109123.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
            <div className="ambience-overlay"></div>
            <div className="ambience-caption">
              <svg
                width="24"
                xmlns="http://www.w3.org/2000/svg"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20m14-7V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              <span>Refined Ambience</span>
            </div>
          </div>
          <div className="ambience-copy">
            <h2 id="ambience-title" className="section-title">
              Ambience &amp; Atmosphere
            </h2>
            <p className="ambience-lead">
              {' '}
              Step into a curated realm of refined calm — where soft amber
              lighting, handcrafted table settings, and sweeping views compose
              an intimate stage for every meal.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <div className="ambience-details">
              <p>
                {' '}
                Macfoster&apos;s dining room balances cinematic space with
                personal warmth: high ceilings, plush seating, and muted
                wine-toned drapery create pockets of privacy while retaining a
                gracious, social flow.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <p>
                {' '}
                Ambient sound design and dimmable pendants sculpt each moment;
                servers move like attentive hosts, allowing conversation and
                cuisine to take center stage.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <p>
                {' '}
                The Castle Rock Lounge offers a layered atmosphere: sunlit
                afternoons with relaxed jazz and signature cocktails, then a
                velvet-toned transformation at night — low light, luminous
                accents, and a pulsing energy that remains effortlessly
                sophisticated.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
            <div className="ambience-cta-group">
              <button
                aria-label="Reserve your table"
                className="btn-primary btn"
              >
                {' '}
                Reserve a Table
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
              <button aria-label="View our menus" className="btn-outline btn">
                {' '}
                View Menus
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
            </div>
          </div>
        </div>
      </section>
      <section id="menus" aria-labelledby="menus-title">
        <div className="menus-wrapper">
          <div className="menus-header">
            <h2 id="menus-title" className="section-title">
              View Menus
            </h2>
            <p className="section-subtitle">
              {' '}
              Explore our curated menus — two distinct expressions of taste and
              atmosphere crafted for memorable dining.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
          <div className="menus-grid">
            <article
              role="region"
              aria-labelledby="macfoster-menu"
              className="menu-card"
            >
              <div className="menu-card-media">
                <img
                  alt="Gourmet lamb chops with vibrant garnish"
                  src="https://images.pexels.com/photos/13304044/pexels-photo-13304044.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
                <div className="menu-card-overlay"></div>
              </div>
              <div className="menu-card-content">
                <div className="menu-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M8 22h8M7 10h10m-5 5v7m0-7a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h3 id="macfoster-menu">Macfoster Fine Dining Menu</h3>
                <p className="menu-description">
                  {' '}
                  A seasonal, chef-led tasting menu focused on refined
                  techniques and locally sourced produce. Expect artful
                  starters, premium mains, and a selective wine list curated to
                  complement each course.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="menu-highlights">
                  <h4>Signature Highlights</h4>
                  <ul>
                    <li>
                      <span>Slow-braised Lamb Duo with port jus</span>
                    </li>
                    <li>
                      <span>
                        Seared Atlantic Barramundi with citrus beurre blanc
                      </span>
                    </li>
                    <li>
                      <span>Truffle-infused Mushroom Risotto</span>
                    </li>
                    <li>
                      <span>Decadent Chocolate Terrine</span>
                    </li>
                  </ul>
                </div>
                <button
                  aria-label="Download Macfoster Fine Dining Menu PDF"
                  className="btn-primary menu-cta btn"
                >
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <path d="m7 10l5 5l5-5"></path>
                    </g>
                  </svg>
                  <span>Download PDF</span>
                </button>
              </div>
            </article>
            <div className="menu-preview-column">
              <div className="preview-card">
                <img
                  alt="Cooked scallops on creamy puree"
                  src="https://images.pexels.com/photos/9201245/pexels-photo-9201245.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
                <div className="preview-overlay"></div>
                <span className="preview-label">Chef&apos;s Specials</span>
              </div>
              <div className="preview-card">
                <img
                  alt="Italian pasta with cherry tomatoes and wine"
                  src="https://images.pexels.com/photos/983587/pexels-photo-983587.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
                <div className="preview-overlay"></div>
                <span className="preview-label">Wine Pairings</span>
              </div>
              <div className="preview-card">
                <img
                  alt="Gourmet beetroot carpaccio"
                  src="https://images.pexels.com/photos/18229213/pexels-photo-18229213.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
                <div className="preview-overlay"></div>
                <span className="preview-label">Seasonal Plates</span>
              </div>
            </div>
            <article
              role="region"
              aria-labelledby="castle-menu"
              className="menu-card"
            >
              <div className="menu-card-media">
                <img
                  alt="Fried chicken bites with sesame seeds"
                  src="https://images.pexels.com/photos/27758756/pexels-photo-27758756.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
                <div className="menu-card-overlay"></div>
              </div>
              <div className="menu-card-content">
                <div className="menu-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 18V5l12-2v13"></path>
                      <circle r="3" cx="6" cy="18"></circle>
                      <circle r="3" cx="18" cy="16"></circle>
                    </g>
                  </svg>
                </div>
                <h3 id="castle-menu">Castle Rock Lounge Menu</h3>
                <p className="menu-description">
                  {' '}
                  Daytime lounge bites and late-night cocktails that evolve with
                  the mood. Light share plates, craft cocktails, premium
                  spirits, and a dedicated DJ-curated drinks list for the
                  after-dark scene.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="menu-highlights">
                  <h4>Lounge Favorites</h4>
                  <ul>
                    <li>
                      <span>Citrus-cured Tuna Crostini</span>
                    </li>
                    <li>
                      <span>O2 Smash Burger Sliders</span>
                    </li>
                    <li>
                      <span>House-spiced Chicken Skewers</span>
                    </li>
                    <li>
                      <span>Burnt Orange Old Fashioned</span>
                    </li>
                  </ul>
                </div>
                <button
                  aria-label="Download Castle Rock Lounge Menu PDF"
                  className="btn-primary menu-cta btn"
                >
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <path d="m7 10l5 5l5-5"></path>
                    </g>
                  </svg>
                  <span>Download PDF</span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section id="reserve" aria-labelledby="reserve-title">
        <div className="reserve-panel">
          <div className="reserve-form-column">
            <h2 id="reserve-title" className="section-title">
              Reserve a Table
            </h2>
            <p className="reserve-intro">
              {' '}
              Experience an evening of refined flavours and effortless
              hospitality. Reserve your table at Macfoster Fine Dining or secure
              a spot at Castle Rock Lounge.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <form
              aria-label="Table reservation form"
              className="reservation-form"
            >
              <div className="form-row">
                <div className="form-group full-width">
                  <label htmlFor="venue-select">Select Venue</label>
                  <div
                    role="tablist"
                    aria-label="Venue selection"
                    className="venue-tabs"
                  >
                    <button
                      id="macfoster-tab"
                      role="tab"
                      type="button"
                      aria-controls="macfoster-panel"
                      aria-selected="true"
                      className="venue-tab active"
                    >
                      {' '}
                      Macfoster Fine Dining
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </button>
                    <button
                      id="castle-tab"
                      role="tab"
                      type="button"
                      aria-controls="castle-panel"
                      aria-selected="false"
                      className="venue-tab"
                    >
                      {' '}
                      Castle Rock Lounge
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </button>
                  </div>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="reservation-date">
                    <svg
                      width="18"
                      xmlns="http://www.w3.org/2000/svg"
                      height="18"
                      viewBox="0 0 24 24"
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
                    <span>Date</span>
                  </label>
                  <input
                    type="date"
                    id="reservation-date"
                    name="date"
                    required="true"
                    aria-required="true"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="reservation-time">
                    <svg
                      width="18"
                      xmlns="http://www.w3.org/2000/svg"
                      height="18"
                      viewBox="0 0 24 24"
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
                    <span>Time</span>
                  </label>
                  <input
                    type="time"
                    id="reservation-time"
                    name="time"
                    required="true"
                    aria-required="true"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="guest-count">
                    <svg
                      width="18"
                      xmlns="http://www.w3.org/2000/svg"
                      height="18"
                      viewBox="0 0 24 24"
                    >
                      <g
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"></path>
                        <circle r="4" cx="9" cy="7"></circle>
                      </g>
                    </svg>
                    <span>Guests</span>
                  </label>
                  <select
                    id="guest-count"
                    name="guests"
                    required="true"
                    aria-required="true"
                  >
                    <option value="true">Select</option>
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6 Guests</option>
                    <option value="7-10">7-10 Guests</option>
                    <option value="10+">10+ Guests</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="guest-name">Name</label>
                  <input
                    type="text"
                    id="guest-name"
                    name="true"
                    required="true"
                    placeholder="Full Name"
                    aria-required="true"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="guest-phone">
                    <svg
                      width="18"
                      xmlns="http://www.w3.org/2000/svg"
                      height="18"
                      viewBox="0 0 24 24"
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
                    <span>Phone</span>
                  </label>
                  <input
                    type="tel"
                    id="guest-phone"
                    name="phone"
                    required="true"
                    placeholder="+234 806 064 8413"
                    aria-required="true"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="guest-email">
                    <svg
                      width="18"
                      xmlns="http://www.w3.org/2000/svg"
                      height="18"
                      viewBox="0 0 24 24"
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
                    <span>Email</span>
                  </label>
                  <input
                    type="email"
                    id="guest-email"
                    name="email"
                    required="true"
                    placeholder="your@email.com"
                    aria-required="true"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group full-width">
                  <label htmlFor="special-requests">Special Requests</label>
                  <textarea
                    id="special-requests"
                    name="requests"
                    rows="3"
                    placeholder="Dietary needs, seating preference, celebrations..."
                  ></textarea>
                </div>
              </div>
              <button
                type="submit"
                className="btn-primary reserve-submit btn-lg btn"
              >
                {' '}
                Confirm Reservation
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
              <div className="whatsapp-quick-reserve">
                <span>Or reserve instantly via WhatsApp</span>
                <a
                  href="https://wa.me/2348060648413"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <div
                    rel="noopener noreferrer"
                    target="_blank"
                    aria-label="Reserve via WhatsApp"
                    className="btn-accent btn"
                  >
                    <svg
                      width="18"
                      xmlns="http://www.w3.org/2000/svg"
                      height="18"
                      viewBox="0 0 24 24"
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
                    <span>WhatsApp Reserve</span>
                  </div>
                </a>
              </div>
            </form>
          </div>
          <div className="reserve-support-column">
            <div className="venue-visual">
              <img
                id="venue-image"
                alt="Elegantly decorated restaurant tables"
                src="https://images.pexels.com/photos/17240968/pexels-photo-17240968.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
              />
              <div className="venue-overlay"></div>
            </div>
            <div className="reservation-notice">
              <h3>Reservation Notice</h3>
              <p>
                {' '}
                A member of our concierge team will confirm availability within
                30 minutes. For parties of 10+, private dining, or event
                enquiries, please contact our events desk directly.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
            <div className="contact-details">
              <a href="tel:+2348060648413">
                <div className="contact-link">
                  <svg
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    viewBox="0 0 24 24"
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
                  <span>+234 806 064 8413</span>
                </div>
              </a>
              <a href="mailto:bookings.oxygenorbis@gmail.com?subject=">
                <div className="contact-link">
                  <svg
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    viewBox="0 0 24 24"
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
                  <span>bookings.oxygenorbis@gmail.com</span>
                </div>
              </a>
            </div>
            <div className="privacy-notice">
              <p>
                {' '}
                Your reservation details are used solely for booking and service
                delivery.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="signature-dishes" aria-labelledby="signature-title">
        <div className="signature-wrapper">
          <div className="signature-hero">
            <div className="signature-hero-media">
              <img
                alt="Gourmet meat and vegetable dish"
                src="https://images.pexels.com/photos/15597769/pexels-photo-15597769.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
              />
              <div className="signature-hero-overlay"></div>
            </div>
            <div className="signature-hero-content">
              <h2 id="signature-title" className="section-title">
                {' '}
                Signature Dishes &amp; Wines
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </h2>
              <p className="section-subtitle">
                {' '}
                An exclusive selection crafted for discerning palates — seasonal
                tasting plates, precision-driven pairings, and cocktails
                designed to elevate every course.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <p className="signature-tagline">
                {' '}
                Each dish is plated with sculptural elegance; every wine is
                chosen to accentuate texture, aroma, and the moment.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
          </div>
          <div className="signature-grid">
            <article className="signature-card">
              <div className="signature-card-media">
                <img
                  alt="Grilled lamb chops with garnish"
                  src="https://images.pexels.com/photos/13304044/pexels-photo-13304044.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
                <div className="signature-card-overlay"></div>
              </div>
              <div className="signature-card-content">
                <h3>Seared Guinea Fowl</h3>
                <p>
                  {' '}
                  Burnt-orange gastrique, charred baby fennel, and almond sable
                  — a harmonious balance of savory, citrus warmth, and crisp
                  texture.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="signature-pairing">
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M8 22h8M7 10h10m-5 5v7m0-7a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <span>Pairs with Pinot Noir</span>
                </div>
              </div>
            </article>
            <article className="signature-card">
              <div className="signature-card-media">
                <img
                  alt="Grilled fish with vegetables"
                  src="https://images.pexels.com/photos/19239119/pexels-photo-19239119.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
                <div className="signature-card-overlay"></div>
              </div>
              <div className="signature-card-content">
                <h3>Pan-Roasted Barracuda</h3>
                <p>
                  {' '}
                  Coconut dashi, turmeric oil, and micro-herb salad — coastal
                  clarity with refined spice notes.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="signature-pairing">
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M8 22h8M7 10h10m-5 5v7m0-7a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <span>Pairs with Chardonnay Reserve</span>
                </div>
              </div>
            </article>
            <article className="signature-card">
              <div className="signature-card-media">
                <img
                  alt="Chicken in sauce with red peppers"
                  src="https://images.pexels.com/photos/15597768/pexels-photo-15597768.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
                <div className="signature-card-overlay"></div>
              </div>
              <div className="signature-card-content">
                <h3>Slow-Braised Beef Short Rib</h3>
                <p>
                  {' '}
                  Red-wine reduction, smoked root purée, and seasonal greens —
                  deep, luxurious comfort with lifted acidity.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="signature-pairing">
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M8 22h8M7 10h10m-5 5v7m0-7a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <span>Pairs with Cabernet Franc</span>
                </div>
              </div>
            </article>
          </div>
          <div className="signature-cocktails">
            <h3>Cocktails &amp; Signature Drinks</h3>
            <div className="cocktails-grid">
              <div className="cocktail-item">
                <div className="cocktail-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M8 22h8M7 10h10m-5 5v7m0-7a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h4>O2 Old Fashioned</h4>
                <p>Barrel-aged bitters, smoked orange, clarity ice</p>
              </div>
              <div className="cocktail-item">
                <div className="cocktail-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M8 22h8M7 10h10m-5 5v7m0-7a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h4>Ibadan Sunset</h4>
                <p>Hibiscus, passionfruit, sparkling prosecco</p>
              </div>
              <div className="cocktail-item">
                <div className="cocktail-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M8 22h8M7 10h10m-5 5v7m0-7a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </div>
                <h4>Tea Garden Martini</h4>
                <p>Earl Grey vodka, lavender foam, lemon oil</p>
              </div>
            </div>
          </div>
          <div className="signature-cta">
            <button className="btn-primary btn">View Full Menus</button>
            <button className="btn-secondary btn">Reserve a Table</button>
          </div>
        </div>
      </section>
      <section id="castle-rock" aria-labelledby="castle-title">
        <div className="castle-section">
          <div className="castle-media">
            <img
              id="castle-day"
              alt="Sophisticated nightclub interior"
              src="https://images.pexels.com/photos/18408870/pexels-photo-18408870.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
              className="castle-image day-image"
            />
            <img
              id="castle-night"
              alt="Elegant lounge bar with seating"
              src="https://images.pexels.com/photos/5863513/pexels-photo-5863513.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
              className="castle-image night-image"
            />
            <div className="castle-overlay"></div>
            <div className="time-indicator">
              <div className="time-toggle">
                <button
                  type="button"
                  data-time="day"
                  aria-label="View day atmosphere"
                  className="active time-btn"
                >
                  <svg
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle r="4" cx="12" cy="12"></circle>
                      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                    </g>
                  </svg>
                  <span>Day</span>
                </button>
                <button
                  type="button"
                  data-time="night"
                  aria-label="View night atmosphere"
                  className="time-btn"
                >
                  <svg
                    width="20"
                    xmlns="http://www.w3.org/2000/svg"
                    height="20"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <span>Night</span>
                </button>
              </div>
            </div>
          </div>
          <div className="castle-copy">
            <h2 id="castle-title" className="section-title">
              {' '}
              Castle Rock Lounge — Day &amp; Night
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </h2>
            <p className="castle-lead">
              {' '}
              By day, Castle Rock is a refined lounge: sunlit alcoves, plush
              leather seating, curated cocktails, and a calm soundtrack that
              invites slow conversations and business meetings.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <p className="castle-description">
              {' '}
              As dusk falls, the space transforms into an exclusive
              nightclub—immersive lighting, a raised DJ booth, and a pulse that
              draws Ibadan&apos;s stylish crowd. Expect handpicked DJs, live
              mixes, and themed evenings that elevate late-night energy without
              sacrificing elegance.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <div className="castle-features">
              <div className="feature-item">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle r="4" cx="12" cy="12"></circle>
                    <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                  </g>
                </svg>
                <div>
                  <h4>Daytime Experience</h4>
                  <p>Relaxed lounge, signature mocktails, poolside views</p>
                </div>
              </div>
              <div className="feature-item">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                <div>
                  <h4>Nighttime Energy</h4>
                  <p>Live DJs, immersive lighting, curated club programming</p>
                </div>
              </div>
            </div>
            <button className="castle-cta btn-primary btn">
              Reserve VIP Table
            </button>
          </div>
          <div className="castle-teasers">
            <div className="events-teaser">
              <h3>Upcoming Events</h3>
              <ul aria-label="Upcoming events">
                <li>
                  <span className="event-day">Friday</span>
                  <span className="event-name">10 PM Club Opening</span>
                </li>
                <li>
                  <span className="event-day">Sunday</span>
                  <span className="event-name">DJ Takeover Night</span>
                </li>
              </ul>
            </div>
            <div className="vip-service">
              <h3>VIP &amp; Bottle Service</h3>
              <p>
                {' '}
                Reserve an intimate corner with bespoke bottle service and
                personalized playlists.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <button className="btn-sm btn-outline btn">Learn More</button>
            </div>
            <div className="service-badges">
              <div className="badge-item">
                <svg
                  width="20"
                  xmlns="http://www.w3.org/2000/svg"
                  height="20"
                  viewBox="0 0 24 24"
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
                <span>Premium Service</span>
              </div>
              <div className="badge-item">
                <svg
                  width="20"
                  xmlns="http://www.w3.org/2000/svg"
                  height="20"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 18V5l12-2v13"></path>
                    <circle r="3" cx="6" cy="18"></circle>
                    <circle r="3" cx="18" cy="16"></circle>
                  </g>
                </svg>
                <span>Live DJs</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer></Footer>
    </div>
  )
}

export default DiningLounge
