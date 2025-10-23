import React from 'react'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import Footer from '../components/footer'
import './events-nightlife.css'

const EventsNightlife = (props) => {
  return (
    <div className="events-nightlife-container1">
      <Helmet>
        <title>Events-Nightlife - Oxygen Orbis</title>
        <meta property="og:title" content="Events-Nightlife - Oxygen Orbis" />
      </Helmet>
      <Navigation></Navigation>
      <div className="events-nightlife-container2">
        <div className="events-nightlife-container3">
          <Script
            html={`<style>
        @keyframes pulse-glow {0% {opacity: 0.4;
transform: scale(1);}
100% {opacity: 0.7;
transform: scale(1.1);}}@keyframes fade-slide-up {from {opacity: 0;
transform: translateY(24px);}
to {opacity: 1;
transform: translateY(0);}}@keyframes pulse-ping {0%,100% {opacity: 1;}
50% {opacity: 0.7;
transform: scale(1.1);}}
        </style> `}
          ></Script>
        </div>
      </div>
      <div className="events-nightlife-container4">
        <div className="events-nightlife-container5">
          <Script
            html={`<style>
@media (prefers-reduced-motion: reduce) {
* {
  animation: none !important;
  transition: none !important;
}
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="events-nightlife-container6">
        <div className="events-nightlife-container7">
          <Script
            html={`<script defer data-name="events-nightlife">
(function(){
  // Hero Audio Preview
  const heroAudioBtn = document.getElementById("heroAudioBtn")
  let audioPlaying = false

  if (heroAudioBtn) {
    heroAudioBtn.addEventListener("click", function () {
      audioPlaying = !audioPlaying
      this.setAttribute("aria-pressed", audioPlaying.toString())
    })
  }

  // Weekly Lineup Tabs
  const tabs = document.querySelectorAll(".tab-btn")
  const panels = document.querySelectorAll(".event-panel")

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", function () {
      // Remove active states
      tabs.forEach((t) => {
        t.classList.remove("active")
        t.setAttribute("aria-selected", "false")
      })

      panels.forEach((p) => {
        p.classList.remove("active")
        p.hidden = true
      })

      // Add active state
      this.classList.add("active")
      this.setAttribute("aria-selected", "true")

      const panelId = this.getAttribute("aria-controls")
      const panel = document.getElementById(panelId)
      if (panel) {
        panel.classList.add("active")
        panel.hidden = false
      }
    })

    // Keyboard navigation
    tab.addEventListener("keydown", function (e) {
      let newIndex

      if (e.key === "ArrowRight") {
        newIndex = (index + 1) % tabs.length
        e.preventDefault()
      } else if (e.key === "ArrowLeft") {
        newIndex = (index - 1 + tabs.length) % tabs.length
        e.preventDefault()
      }

      if (newIndex !== undefined) {
        tabs[newIndex].focus()
        tabs[newIndex].click()
      }
    })
  })

  // Event Posters Carousel
  const posterCards = document.querySelectorAll(".poster-card")
  const thumbnails = document.querySelectorAll(".thumbnail-btn")

  posterCards.forEach((card, index) => {
    card.addEventListener("click", function () {
      posterCards.forEach((c) => c.classList.remove("active"))
      this.classList.add("active")

      const infoPanel = this.querySelector(".info-panel")
      const isExpanded = infoPanel.getAttribute("aria-expanded") === "true"
      infoPanel.setAttribute("aria-expanded", (!isExpanded).toString())
    })
  })

  thumbnails.forEach((thumb, index) => {
    thumb.addEventListener("click", function () {
      if (posterCards[index]) {
        posterCards.forEach((c) => c.classList.remove("active"))
        posterCards[index].classList.add("active")
        posterCards[index].scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        })
      }
    })
  })

  // Music Snippets
  const snippetBtns = document.querySelectorAll(".snippet-btn")

  snippetBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      snippetBtns.forEach((b) => {
        b.classList.remove("active")
        b.setAttribute("aria-pressed", "false")
      })

      this.classList.add("active")
      this.setAttribute("aria-pressed", "true")
    })
  })

  // Volume Control
  const volumeSlider = document.getElementById("volumeSlider")
  if (volumeSlider) {
    volumeSlider.addEventListener("input", function () {
      // Volume control logic would go here
      console.log("Volume:", this.value)
    })
  }

  // Venue Map Hotspots
  const hotspots = document.querySelectorAll(".hotspot button")

  hotspots.forEach((hotspot) => {
    hotspot.addEventListener("click", function () {
      const info = this.nextElementSibling
      if (info) {
        const isVisible = info.style.opacity === "1"
        info.style.opacity = isVisible ? "0" : "1"
        info.style.pointerEvents = isVisible ? "none" : "auto"
      }
    })
  })

  // Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  }

  const fadeElements = document.querySelectorAll(
    ".mini-event-card, .artist-card, .info-card"
  )

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  fadeElements.forEach((el) => observer.observe(el))

  // Parallax effect for hero visual accent
  let ticking = false
  const heroAccent = document.querySelector(".hero-visual-accent")

  function updateParallax() {
    const scrolled = window.pageYOffset
    if (heroAccent) {
      const yPos = scrolled * 0.3
      heroAccent.style.transform = \`translateY(\${yPos}px) scale(1.1)\`
    }
    ticking = false
  }

  function requestTick() {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax)
      ticking = true
    }
  }

  window.addEventListener("scroll", requestTick, { passive: true })
})()
</script>`}
          ></Script>
        </div>
      </div>
      <section
        id="hero-section"
        role="region"
        aria-label="Weekly events hero"
        className="hero-events"
      >
        <div className="hero-container">
          <div className="hero-media">
            <video
              src="https://videos.pexels.com/video-files/2022395/2022395-hd_1920_1080_30fps.mp4"
              loop="true"
              muted="true"
              autoPlay="true"
              aria-hidden="true"
              playsInline="true"
              className="hero-video"
            ></video>
            <div className="hero-scrim2"></div>
            <div className="hero-visual-accent"></div>
          </div>
          <div className="hero-content1">
            <div className="hero-badge1">
              <svg
                width="20"
                xmlns="http://www.w3.org/2000/svg"
                height="20"
                viewbox="0 0 24 24"
                className="events-nightlife-icon10"
              >
                <g
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4"></path>
                  <circle r="2" cx="4" cy="20"></circle>
                </g>
              </svg>
              <span>Tonight at Castle Rock</span>
            </div>
            <h1 className="hero-title">Events &amp; Nightlife</h1>
            <p className="hero-subtitle">
              {' '}
              An immersive soundtrack of Ibadan&apos;s finest nights — curated
              sets, glowing visuals, and moments made for memories.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <div className="hero-lineup-preview">
              <div className="lineup-card">
                <div className="lineup-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewbox="0 0 24 24"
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
                </div>
                <div className="lineup-text">
                  <span className="lineup-label">This Week</span>
                  <span className="lineup-value">3 Premium Events</span>
                </div>
              </div>
              <div className="lineup-card">
                <div className="lineup-icon">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewbox="0 0 24 24"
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
                <div className="lineup-text">
                  <span className="lineup-label">Featured Tonight</span>
                  <span className="lineup-value">
                    DJ &amp; Live Performances
                  </span>
                </div>
              </div>
            </div>
            <div className="hero-audio-preview events-nightlife-hero-audio-preview">
              <button
                id="heroAudioBtn"
                aria-label="Play tonight's soundscape preview"
                aria-pressed="false"
                className="audio-btn"
              >
                <svg
                  width="20"
                  xmlns="http://www.w3.org/2000/svg"
                  height="20"
                  viewbox="0 0 24 24"
                  className="icon-play"
                >
                  <path
                    d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                <svg
                  width="20"
                  xmlns="http://www.w3.org/2000/svg"
                  height="20"
                  viewbox="0 0 24 24"
                  className="icon-pause"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="14" y="3" rx="1" width="5" height="18"></rect>
                    <rect x="5" y="3" rx="1" width="5" height="18"></rect>
                  </g>
                </svg>
                <span>Preview Tonight&apos;s Soundscape</span>
              </button>
              <span className="audio-label">
                Tap to feel the mood before you arrive
              </span>
            </div>
            <div className="hero-cta-group1 events-nightlife-hero-cta-group">
              <button className="btn-primary btn-lg btn events-nightlife-btn1">
                Reserve VIP Table
              </button>
              <button className="btn-lg btn-outline btn">
                View Full Lineup
              </button>
            </div>
          </div>
        </div>
      </section>
      <section
        id="event-posters-section"
        role="region"
        aria-label="Event poster gallery"
        className="event-posters events-nightlife-event-posters"
      >
        <div className="posters-container">
          <header className="posters-header">
            <h2 className="section-title">Interactive Poster Gallery</h2>
            <p className="section-subtitle">
              {' '}
              Hover to explore details, artists, and exclusive offers
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </header>
          <div
            role="application"
            aria-label="Event posters carousel"
            aria-roledescription="carousel"
            className="carousel-wrapper"
          >
            <div className="carousel-main">
              <article role="article" className="active poster-card">
                <img
                  alt="One Man Band Apala Night event poster with warm atmospheric lighting"
                  src="https://images.pexels.com/photos/2240765/pexels-photo-2240765.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
                <div aria-expanded="false" className="info-panel">
                  <h3>One Man Band Apala Night</h3>
                  <p>
                    {' '}
                    Warm tones and kinetic brush strokes capture the soul of
                    local rhythm
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <div className="poster-meta">
                    <span>Saturday | 10 PM</span>
                    <span>VIP Tables Available</span>
                  </div>
                  <button className="btn-primary btn-sm btn">RSVP Now</button>
                </div>
              </article>
              <article role="article" className="poster-card">
                <img
                  alt="DJ &amp; Hype Sensational Sunday event poster"
                  src="https://images.pexels.com/photos/9005437/pexels-photo-9005437.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
                <div aria-expanded="false" className="info-panel">
                  <h3>Sensational Sunday</h3>
                  <p>
                    {' '}
                    Neon-draped visuals pulse on hover; discover guest DJs and
                    exclusive drink pairings
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <div className="poster-meta">
                    <span>Sunday | 8 PM</span>
                    <span>Late-Night Menu</span>
                  </div>
                  <button className="btn-primary btn-sm btn">
                    Reserve Table
                  </button>
                </div>
              </article>
              <article role="article" className="poster-card">
                <img
                  alt="Ladies Night event poster with elegant gold accents"
                  src="https://images.pexels.com/photos/16978575/pexels-photo-16978575.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
                <div aria-expanded="false" className="info-panel">
                  <h3>Ladies Night</h3>
                  <p>
                    {' '}
                    Elegant gold accents flutter with motion—unlock ladies-night
                    perks and guest-list access
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                  <div className="poster-meta">
                    <span>Wednesday | 9 PM</span>
                    <span>Complimentary Cocktails</span>
                  </div>
                  <button className="btn-primary btn-sm btn">
                    Join Guest List
                  </button>
                </div>
              </article>
            </div>
            <div className="carousel-thumbnails">
              <button
                aria-label="View Karaoke Night poster"
                className="thumbnail-btn"
              >
                <img
                  alt="Karaoke Night thumbnail"
                  src="https://images.pexels.com/photos/18408870/pexels-photo-18408870.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
              </button>
              <button
                aria-label="View Y2K Party poster"
                className="thumbnail-btn"
              >
                <img
                  alt="Y2K Party thumbnail"
                  src="https://images.pexels.com/photos/7715512/pexels-photo-7715512.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
              </button>
              <button
                aria-label="View Special Event poster"
                className="thumbnail-btn"
              >
                <img
                  alt="Special Event thumbnail"
                  src="https://images.pexels.com/photos/27501666/pexels-photo-27501666.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
              </button>
              <button
                aria-label="View Live Performance poster"
                className="thumbnail-btn"
              >
                <img
                  alt="Live Performance thumbnail"
                  src="https://images.pexels.com/photos/18385005/pexels-photo-18385005.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
              </button>
            </div>
          </div>
        </div>
      </section>
      <section
        id="join-party-section"
        role="region"
        aria-label="Event booking and reservation"
        className="join-party"
      >
        <div className="join-container">
          <div className="cta-col">
            <h2 className="hero-title">Join the Party</h2>
            <p className="section-content">
              {' '}
              Secure your spot at Ibadan&apos;s most exclusive nightlife —
              reserve premium lounge seating or VIP club access now and
              experience curated nights, signature cocktails, and live rhythm.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <div className="booking-options">
              <div className="option-card">
                <h3>Lounge Table</h3>
                <p>Casual VIP seating with bottle service</p>
              </div>
              <div className="option-card">
                <h3>Club Booth</h3>
                <p>Reserved dance-floor view</p>
              </div>
              <div className="option-card events-nightlife-option-card3">
                <h3>Private VIP Room</h3>
                <p>Personal service, bespoke menu</p>
              </div>
            </div>
            <div className="cta-actions">
              <button
                role="button"
                aria-label="Reserve lounge or club seating"
                className="btn-xl btn-primary btn"
              >
                {' '}
                Reserve Your Table
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
              <div className="contact-info">
                <svg
                  width="18"
                  xmlns="http://www.w3.org/2000/svg"
                  height="18"
                  viewbox="0 0 24 24"
                  className="events-nightlife-icon28"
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
                <span>WhatsApp: +234 806 064 8413</span>
              </div>
            </div>
          </div>
          <div className="events-col">
            <article
              role="article"
              className="mini-event-card events-nightlife-mini-event-card1"
            >
              <img
                alt="Elegant lounge atmosphere"
                src="https://images.pexels.com/photos/11828428/pexels-photo-11828428.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
              />
              <div className="mini-card-content">
                <span className="category-chip">Wednesday</span>
                <h4>Ladies Night</h4>
              </div>
            </article>
            <article
              role="article"
              className="mini-event-card events-nightlife-mini-event-card2"
            >
              <img
                alt="Elegant bar setting"
                src="https://images.pexels.com/photos/5490965/pexels-photo-5490965.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
              />
              <div className="mini-card-content">
                <span className="category-chip">Thursday</span>
                <h4>Karaoke</h4>
              </div>
            </article>
            <article
              role="article"
              className="mini-event-card events-nightlife-mini-event-card3"
            >
              <img
                alt="Club atmosphere"
                src="https://images.pexels.com/photos/9005443/pexels-photo-9005443.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
              />
              <div className="mini-card-content events-nightlife-mini-card-content3">
                <span className="category-chip">Friday</span>
                <h4 className="events-nightlife-text33">Y2K / club</h4>
              </div>
            </article>
            <article
              role="article"
              className="mini-event-card events-nightlife-mini-event-card4"
            >
              <img
                alt="Elegant bar setting"
                src="https://images.pexels.com/photos/5490965/pexels-photo-5490965.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
              />
              <div className="mini-card-content">
                <span className="category-chip">Saturday</span>
                <h4>Apala Night</h4>
              </div>
            </article>
            <article
              role="article"
              className="mini-event-card events-nightlife-mini-event-card5"
            >
              <img
                alt="DJ performance"
                src="https://images.pexels.com/photos/7715613/pexels-photo-7715613.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
              />
              <div className="mini-card-content">
                <span className="category-chip">Sunday</span>
                <h4>live at o2</h4>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        id="venue-access-section"
        role="region"
        aria-label="Venue location and access information"
        className="venue-access events-nightlife-venue-access"
      >
        <div className="venue-container">
          <header className="venue-header">
            <h2 className="section-title">Venue &amp; Access</h2>
            <p className="section-subtitle">
              {' '}
              Effortless arrival and seamless movement throughout Castle Rock
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </header>
          <div className="venue-layout">
            <div
              role="application"
              aria-label="Venue map"
              className="map-panel"
            >
              <img
                alt="Castle Rock Lounge &amp; Club venue layout"
                src="https://images.pexels.com/photos/18408870/pexels-photo-18408870.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
              />
              <div className="map-overlay">
                <div className="events-nightlife-hotspot1 hotspot-1 hotspot">
                  <button aria-label="Main Entrance information">
                    <svg
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      viewbox="0 0 24 24"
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
                  </button>
                  <div className="hotspot-info">
                    <h4>Main Entrance</h4>
                    <p>Valet &amp; drop-off service</p>
                  </div>
                </div>
                <div className="events-nightlife-hotspot2 hotspot-2 hotspot">
                  <button aria-label="Lounge area information">
                    <svg
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      viewbox="0 0 24 24"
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
                  </button>
                  <div className="hotspot-info">
                    <h4>Lounge Lobby</h4>
                    <p>Daytime seating &amp; reservations</p>
                  </div>
                </div>
                <div className="events-nightlife-hotspot3 hotspot-3 hotspot">
                  <button aria-label="VIP Terrace information">
                    <svg
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      viewbox="0 0 24 24"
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
                  </button>
                  <div className="hotspot-info">
                    <h4>VIP Terrace</h4>
                    <p>Private bookings only</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="info-panels">
              <article className="info-card">
                <div className="card-icon">
                  <svg
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    viewbox="0 0 24 24"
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
                </div>
                <h3>Arrival &amp; Valet</h3>
                <p>
                  {' '}
                  Dedicated valet and covered drop-off at the Main Entrance for
                  swift, discreet arrivals. Secure overnight parking available
                  on request.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
              <article className="info-card">
                <div className="card-icon">
                  <svg
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    viewbox="0 0 24 24"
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
                </div>
                <h3>Accessibility</h3>
                <p>
                  {' '}
                  Step-free ramps, wide doorways, and reserved accessible
                  seating ensure inclusive access. Accessible restrooms and
                  priority elevators connect all areas.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
              <article className="info-card">
                <div className="card-icon">
                  <svg
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    viewbox="0 0 24 24"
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
                </div>
                <h3>VIP Access</h3>
                <p>
                  {' '}
                  Private entrance and expedited service for VIP guests.
                  Discreet escorting to VIP booths, terrace suites, or private
                  event spaces upon arrival.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
              <article className="info-card">
                <div className="card-icon">
                  <svg
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
                    viewbox="0 0 24 24"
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
                <h3>Contact &amp; Reservations</h3>
                <p>
                  {' '}
                  For group access, bottle service, or private events, contact
                  our team at +234 806 064 8413 or
                  bookings.oxygenorbis@gmail.com
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
            </div>
          </div>
          <div className="directions-note">
            <p>
              {' '}
              From the main hotel entrance follow the lakeside promenade to
              reach the Lounge Lobby (3-minute walk). Club Entrance is accessed
              via the terrace walkway adjacent to the pool area.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
        </div>
      </section>
      <Footer></Footer>
    </div>
  )
}

export default EventsNightlife
