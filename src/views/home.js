import React from 'react'
import { Link } from 'react-router-dom'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import Footer from '../components/footer'
import './home.css'

const Home = (props) => {
  return (
    <div className="home-container1">
      <Helmet>
        <title>Oxygen Orbis</title>
        <meta property="og:title" content="Oxygen Orbis" />
      </Helmet>
      <div className="home-container2">
        <div className="home-container3">
          <Script
            html={`<style>
        @keyframes heroReveal {from {opacity: 0;
transform: translateY(12px);}
to {opacity: 1;
transform: translateY(0);}}@keyframes fadeInUp {from {opacity: 0;
transform: translateY(12px);}
to {opacity: 1;
transform: translateY(0);}}
        </style> `}
          ></Script>
        </div>
      </div>
      <div className="home-container4">
        <div className="home-container5">
          <Script
            html={`<style>
@media (prefers-reduced-motion: reduce) {
.hero__panel {
  animation: none;
  opacity: 1;
}
.hero__thumb:hover {
  transform: none;
}
}
@media (prefers-reduced-motion: reduce) {
.highlights__card {
  animation: none;
  opacity: 1;
}
.highlights__card:hover {
  transform: none;
}
}
@media (prefers-reduced-motion: reduce) {
.room-card:hover {
  transform: none;
}
.room-card:hover img {
  transform: none;
}
}
@media (prefers-reduced-motion: reduce) {
.persona-panel:hover {
  transform: none;
}
}
@media (prefers-reduced-motion: reduce) {
.book-bar {
  transition: none;
}
}
@media (prefers-reduced-motion: reduce) {
.social-proof__feature:hover, .social-proof__card:hover {
  transform: none;
}
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="home-container6">
        <div className="home-container7">
          <Script
            html={`<script defer data-name="homepage">
(function(){
  // Navigation scroll effect
  const navBar = document.querySelector(".nav-bar")
  let lastScroll = 0

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset

    if (currentScroll > 100) {
      navBar.classList.add("scrolled")
    } else {
      navBar.classList.remove("scrolled")
    }

    lastScroll = currentScroll
  })

  // Theme toggle functionality
  const themeToggle = document.getElementById("theme-toggle")
  const htmlElement = document.documentElement

  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme") || "light"
    const newTheme = currentTheme === "light" ? "dark" : "light"

    htmlElement.setAttribute("data-theme", newTheme)
    themeToggle.setAttribute("aria-pressed", newTheme === "dark")

    // Toggle icon visibility
    const sunIcon = themeToggle.querySelector(".theme-icon--sun")
    const moonIcon = themeToggle.querySelector(".theme-icon--moon")

    if (newTheme === "dark") {
      sunIcon.style.display = "none"
      moonIcon.style.display = "block"
    } else {
      sunIcon.style.display = "block"
      moonIcon.style.display = "none"
    }

    // Store preference
    localStorage.setItem("theme", newTheme)
  })

  // Load saved theme preference
  const savedTheme = localStorage.getItem("theme") || "light"
  htmlElement.setAttribute("data-theme", savedTheme)
  if (savedTheme === "dark") {
    const sunIcon = themeToggle.querySelector(".theme-icon--sun")
    const moonIcon = themeToggle.querySelector(".theme-icon--moon")
    sunIcon.style.display = "none"
    moonIcon.style.display = "block"
    themeToggle.setAttribute("aria-pressed", "true")
  }

  // Hamburger menu toggle
  const hamburger = document.getElementById("hamburger")
  const navLinks = document.getElementById("nav-links")

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      const isExpanded = hamburger.getAttribute("aria-expanded") === "true"
      hamburger.setAttribute("aria-expanded", !isExpanded)
      navLinks.style.display = isExpanded ? "none" : "flex"
    })
  }

  // Hero parallax effect
  const heroMedia = document.querySelector(".hero__media")

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const rate = scrolled * 0.2

    if (heroMedia) {
      heroMedia.style.transform = \`translateY(\${rate}px)\`
    }
  })

  // Intersection Observer for fade-in animations
  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe all cards and sections
  const animatedElements = document.querySelectorAll(
    ".highlights__card, .room-card, .persona-panel, .social-proof__card"
  )
  animatedElements.forEach((el) => observer.observe(el))

  // Video controls - pause/play on visibility
  const heroVideo = document.querySelector(".hero__video")
  if (heroVideo) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            heroVideo.play()
          } else {
            heroVideo.pause()
          }
        })
      },
      { threshold: 0.5 }
    )

    videoObserver.observe(heroVideo)
  }

  // Newsletter form submission
  const newsletterForm = document.querySelector(".newsletter__form")
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault()
      const email = document.getElementById("newsletter-email").value

      // Simulate form submission
      alert(\`Thank you for subscribing! We'll send updates to \${email}\`)
      newsletterForm.reset()
    })
  }

  // Book bar interactions
  const bookBtn = document.getElementById("book-btn")
  if (bookBtn) {
    bookBtn.addEventListener("click", () => {
      alert(
        "Booking system opening... This would redirect to your booking page or open a booking modal."
      )
    })
  }

  // All "Book Now" buttons
  const bookButtons = document.querySelectorAll(".btn--book, .room-card .btn")
  bookButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      alert(
        "Opening booking system... This would navigate to the booking page with the selected room."
      )
    })
  })

  // Smooth parallax on scroll for multiple elements
  const parallaxElements = document.querySelectorAll(
    ".highlights__card--featured img, .newsletter__visual img"
  )
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset

    parallaxElements.forEach((el, index) => {
      const rate = scrolled * (0.1 + index * 0.05)
      el.style.transform = \`translateY(\${rate}px)\`
    })
  })

  // Room card tilt effect on mouse move
  const roomCards = document.querySelectorAll(".room-card")
  roomCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const centerX = rect.width / 2
      const centerY = rect.height / 2

      const rotateX = (y - centerY) / 20
      const rotateY = (centerX - x) / 20

      card.style.transform = \`perspective(800px) rotateX(\${rotateX}deg) rotateY(\${rotateY}deg) translateZ(6px)\`
    })

    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(800px) rotateX(0) rotateY(0) translateZ(0)"
    })
  })

  // Respect prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  )

  if (prefersReducedMotion.matches) {
    // Disable all animations
    document.querySelectorAll("*").forEach((el) => {
      el.style.animation = "none"
      el.style.transition = "none"
    })
  }
})()
</script>`}
          ></Script>
        </div>
      </div>
      <section role="region" aria-label="Hero" className="hero">
        <div className="hero__media">
          <video
            src="https://videos.pexels.com/video-files/4069480/4069480-hd_1280_720_50fps.mp4"
            loop="true"
            muted="true"
            poster="https://images.pexels.com/videos/4069480/pictures/preview-0.jpg"
            autoPlay="true"
            aria-label="Luxury resort aerial view"
            playsInline="true"
            className="hero__video"
          ></video>
          <div className="hero__scrim"></div>
          <div className="hero__panel">
            <h1 className="hero-title">Welcome to Oxygen Orbis Resort</h1>
            <p className="hero-subtitle">Luxury. Leisure. Lifestyle.</p>
            <p className="hero__description">
              {' '}
              An exclusive sanctuary in Ibadan where cinematic design, serene
              nature, and effortless service meet. Glide into sprawling gardens,
              a luminous pool, and refined interiors.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <button
              aria-label="Book now"
              className="btn-primary btn--book btn-lg btn"
            >
              {' '}
              Book Now
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </button>
          </div>
        </div>
        <div className="hero__thumbs">
          <div className="hero__thumb">
            <img
              alt="Luxury suite with private pool"
              src="https://images.pexels.com/photos/2506990/pexels-photo-2506990.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
          </div>
          <div className="hero__thumb">
            <img
              alt="Elegant dining interior"
              src="https://images.pexels.com/photos/3201922/pexels-photo-3201922.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
          </div>
          <div className="hero__thumb">
            <img
              alt="Modern spa facility"
              src="https://images.pexels.com/photos/14929512/pexels-photo-14929512.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
          </div>
          <div className="hero__thumb">
            <img
              alt="Luxury lounge area"
              src="https://images.pexels.com/photos/2506992/pexels-photo-2506992.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
          </div>
        </div>
      </section>
      <Navigation></Navigation>
      <header
        role="navigation"
        aria-label="Primary"
        className="nav-bar home-nav-bar"
      >
        <div className="brand">
          <span className="brand__name">Oxygen Orbis Resort</span>
        </div>
        <nav id="nav-links" className="links">
          <Link to="/">
            <div aria-label="Home" className="home-nav-link1 nav-link">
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
                  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
                  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                </g>
              </svg>
              <span>Home</span>
            </div>
          </Link>
          <Link to="/rooms-booking">
            <div
              aria-label="Rooms &amp; Booking"
              className="home-nav-link2 nav-link"
            >
              <svg
                width="20"
                xmlns="http://www.w3.org/2000/svg"
                height="20"
                viewBox="0 0 24 24"
              >
                <path
                  d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              <span>Rooms</span>
            </div>
          </Link>
          <Link to="/dining-lounge">
            <div
              aria-label="Dining &amp; Lounge"
              className="home-nav-link3 nav-link"
            >
              <svg
                width="20"
                xmlns="http://www.w3.org/2000/svg"
                height="20"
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
              <span>Dining</span>
            </div>
          </Link>
          <Link to="/menu">
            <div aria-label="Menu" className="home-nav-link4 nav-link">
              <span>Menu</span>
            </div>
          </Link>
          <Link to="/wellness">
            <div aria-label="Wellness" className="home-nav-link5 nav-link">
              <span>Wellness</span>
            </div>
          </Link>
          <Link to="/experiences">
            <div aria-label="Experiences" className="home-nav-link6 nav-link">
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
              <span>Experiences</span>
            </div>
          </Link>
          <Link to="/events-nightlife">
            <div
              aria-label="Events &amp; Nightlife"
              className="home-nav-link7 nav-link"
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
                  <path d="M8 2v4m8-4v4"></path>
                  <rect x="3" y="4" rx="2" width="18" height="18"></rect>
                  <path d="M3 10h18"></path>
                </g>
              </svg>
              <span>Events</span>
            </div>
          </Link>
          <Link to="/contact">
            <div aria-label="Contact" className="home-nav-link8 nav-link">
              <span>Contact</span>
            </div>
          </Link>
        </nav>
        <div className="actions">
          <button
            id="hamburger"
            aria-label="Toggle navigation"
            aria-controls="nav-links"
            aria-expanded="false"
            className="hamburger"
          >
            <svg
              width="24"
              xmlns="http://www.w3.org/2000/svg"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 5h16M4 12h16M4 19h16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </button>
        </div>
      </header>
      <section
        role="region"
        aria-labelledby="highlights-title"
        className="highlights"
      >
        <div className="highlights__hero">
          <div className="highlights__card--featured highlights__card">
            <img
              alt="Luxury twin bed suite"
              src="https://images.pexels.com/photos/3688261/pexels-photo-3688261.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
            <div className="highlights__content">
              <h2 id="highlights-title" className="section-title">
                Accommodation
              </h2>
              <p className="section-content">
                {' '}
                Rest in refined comfort: A curated selection of rooms and suites
                crafted with warm wooden finishes, floor-to-ceiling windows, and
                plush linens. Each stay includes complimentary breakfast,
                high-speed WiFi, and exclusive pool access for a seamless
                escape.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
          </div>
          <div className="highlights__card">
            <img
              alt="Wine glass with ocean view"
              src="https://images.pexels.com/photos/3761182/pexels-photo-3761182.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
            <div className="highlights__content">
              <h3 className="section-subtitle">Dining &amp; Lounge</h3>
              <p className="section-content">
                {' '}
                Culinary theatre and curated cocktails: Macfoster Fine Dining
                delivers world-class cuisine and premium wine pairings while
                Castle Rock Lounge transforms from a daylight lounge to an
                intimate night club.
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
      <section
        role="region"
        aria-labelledby="rooms-title"
        className="rooms-preview"
      >
        <div className="rooms-preview__header">
          <h2 id="rooms-title" className="section-title">
            Rooms Preview
          </h2>
          <p className="section-subtitle">
            {' '}
            A curated glimpse of our suites — immaculate finishes, cinematic
            views, and effortless comfort. Each room pairs polished wooden
            textures with soft ambient lighting for a restorative stay in
            Ibadan.
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </p>
        </div>
        <div className="rooms-grid">
          <article
            role="group"
            aria-labelledby="room-standard-title"
            className="room-card"
          >
            <img
              alt="Standard Room with twin beds"
              src="https://images.pexels.com/photos/3688261/pexels-photo-3688261.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
            <div className="room-card__content">
              <h3 id="room-standard-title" className="room-card__title">
                Standard Room
              </h3>
              <p className="room-card__price">₦30,000</p>
              <p className="room-card__description">
                {' '}
                Cozy wooden interior, 55&quot; TV, fridge, complimentary
                breakfast, and pool access.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <button
                aria-label="Book Standard Room"
                className="btn-sm btn-outline btn"
              >
                {' '}
                Book
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
            </div>
          </article>
          <article
            role="group"
            aria-labelledby="room-classic-title"
            className="room-card"
          >
            <img
              alt="Classic Room with elegant design"
              src="https://images.pexels.com/photos/31817155/pexels-photo-31817155.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
            <div className="room-card__content">
              <h3 id="room-classic-title" className="room-card__title">
                Classic Room
              </h3>
              <p className="room-card__price">₦35,000</p>
              <p className="room-card__description">
                {' '}
                Elevated layout with ambient lighting and subtle luxury touches.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <button
                aria-label="Book Classic Room"
                className="btn-sm btn-outline btn"
              >
                {' '}
                Book
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
            </div>
          </article>
          <article
            role="group"
            aria-labelledby="room-deluxe-title"
            className="room-card"
          >
            <img
              alt="Deluxe Room with lounge area"
              src="https://images.pexels.com/photos/2506992/pexels-photo-2506992.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
            <div className="room-card__content">
              <h3 id="room-deluxe-title" className="room-card__title">
                Deluxe Room
              </h3>
              <p className="room-card__price">₦44,000</p>
              <p className="room-card__description">
                {' '}
                Window bed with scenic views, refined wooden finish, and
                thoughtful amenities.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <button
                aria-label="Book Deluxe Room"
                className="btn-sm btn-outline btn"
              >
                {' '}
                Book
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
            </div>
          </article>
          <article
            role="group"
            aria-labelledby="room-diplomatic-title"
            className="room-card"
          >
            <img
              alt="Diplomatic Room bathroom"
              src="https://images.pexels.com/photos/7005271/pexels-photo-7005271.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
            <div className="room-card__content">
              <h3 id="room-diplomatic-title" className="room-card__title">
                {' '}
                Diplomatic Room
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </h3>
              <p className="room-card__price">₦55,000</p>
              <p className="room-card__description">
                {' '}
                Elegant décor and premium comfort with panoramic window views.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <button
                aria-label="Book Diplomatic Room"
                className="btn-sm btn-outline btn"
              >
                {' '}
                Book
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
            </div>
          </article>
          <article
            role="group"
            aria-labelledby="room-diplomatic-title"
            className="room-card"
          >
            <img
              alt="Diplomatic Room bathroom"
              src="https://images.pexels.com/photos/7005271/pexels-photo-7005271.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
            <div className="room-card__content">
              <h3 id="room-diplomatic-title" className="room-card__title">
                {' '}
                EXECUTIVE SUITE
              </h3>
              <p className="room-card__price">₦77,000</p>
              <p className="room-card__description">
                {' '}
                Elegant décor and premium comfort with panoramic window views.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <button
                aria-label="Book Diplomatic Room"
                className="btn-sm btn-outline btn"
              >
                {' '}
                Book
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
            </div>
          </article>
        </div>
        <div className="rooms-preview__footer">
          <p className="rooms-preview__note">
            <svg
              width="20"
              xmlns="http://www.w3.org/2000/svg"
              height="20"
              viewBox="0 0 24 24"
            >
              <path
                d="M20 6L9 17l-5-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
            <span>
              {' '}
              All guests enjoy complimentary breakfast, high-speed WiFi, and
              exclusive pool access.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </span>
          </p>
          <Link
            to="/rooms-booking"
            className="home-btn7 btn-primary btn-lg btn"
          >
            Explore Full Details
          </Link>
        </div>
      </section>
      <section
        role="region"
        aria-labelledby="about-title"
        className="about-oxygen"
      >
        <div className="about-oxygen__intro">
          <h2 id="about-title" className="section-title">
            Oxygen Orbis Resort
          </h2>
          <p className="about-oxygen__lead">
            {' '}
            Ibadan&apos;s signature escape — a refined sanctuary where
            contemporary luxury meets restful leisure.
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </p>
          <p className="section-content">
            {' '}
            Meticulously curated spaces, warm Nigerian hospitality, and
            discreet, modern service combine to create an intimate resort
            experience for discerning travelers and local connoisseurs alike.
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </p>
          <p className="section-content">
            {' '}
            Here, every detail is designed to delight: cinematic architecture,
            serene gardens, and thoughtfully appointed rooms that balance
            timeless craftsmanship with modern conveniences. Whether you seek
            restorative wellness, culinary excellence, or vibrant nightlife,
            Oxygen Orbis transforms moments into memorable, elevated stays.
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </p>
          <div className="about-oxygen__promise">
            <p className="about-oxygen__promise-text">
              {' '}
              Our promise: effortless comfort, uncompromised quality, and an
              inspired atmosphere that invites guests to breathe easier, indulge
              thoughtfully, and return renewed.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
        </div>
        <div className="about-oxygen__personas">
          <div className="persona-panel">
            <img
              alt="Luxury breakfast in hotel room"
              src="https://images.pexels.com/photos/3771837/pexels-photo-3771837.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
            <h3 className="persona-panel__label">For Business Travelers</h3>
            <p className="persona-panel__body">
              {' '}
              High-speed connectivity, refined workspaces, and seamless check-in
              for professionals seeking productivity without compromise.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
          <div className="persona-panel">
            <img
              alt="Luxury hotel corridor"
              src="https://images.pexels.com/photos/5371582/pexels-photo-5371582.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
            <h3 className="persona-panel__label">For Leisure Seekers</h3>
            <p className="persona-panel__body">
              {' '}
              Unwind with spa treatments, poolside cocktails, and curated
              experiences that celebrate relaxation and indulgence.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
          <div className="persona-panel">
            <img
              alt="Elegant dining experience"
              src="https://images.pexels.com/photos/3201922/pexels-photo-3201922.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
            <h3 className="persona-panel__label">For Culinary Enthusiasts</h3>
            <p className="persona-panel__body">
              {' '}
              Discover world-class dining, premium wines, and vibrant nightlife
              that elevate every meal into a memorable occasion.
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
        role="region"
        aria-labelledby="newsletter-heading"
        className="newsletter"
      >
        <div className="newsletter__panel">
          <div className="newsletter__content">
            <h2 id="newsletter-heading" className="section-title">
              {' '}
              Join the Oxygen Circle
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </h2>
            <p className="section-subtitle">
              {' '}
              Exclusive offers, curated experiences, and first access to events.
              Sign up for elegant escapes, seasonal packages, and dining
              privileges delivered to your inbox.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <form
              aria-labelledby="newsletter-heading"
              className="newsletter__form"
            >
              <label htmlFor="newsletter-email" className="newsletter__label">
                {' '}
                Email address
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </label>
              <div className="newsletter__input-group">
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
                <input
                  type="email"
                  id="newsletter-email"
                  required="true"
                  placeholder="your.email@example.com"
                  aria-required="true"
                  className="newsletter__input"
                />
              </div>
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="btn-primary btn-lg btn"
              >
                {' '}
                Subscribe Now
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
            </form>
          </div>
          <div className="newsletter__visual">
            <img
              alt="Luxury resort reception"
              src="https://images.pexels.com/photos/3771110/pexels-photo-3771110.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
          </div>
        </div>
      </section>
      <aside
        id="book-bar"
        role="complementary"
        aria-label="Book your stay quick actions"
        className="home-book-bar book-bar"
      >
        <div className="book-bar__cta">
          <h2 className="book-bar__title">Book Your Stay</h2>
          <p className="book-bar__support">
            {' '}
            Reserve effortless luxury in seconds. Tap to choose rooms, view live
            rates, and confirm with secure checkout.
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </p>
          <button
            id="book-btn"
            aria-label="Book your stay"
            className="btn-primary btn"
          >
            {' '}
            Instant Booking
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </button>
        </div>
        <div className="book-bar__utils">
          <div className="book-bar__badge">
            <span>Check Availability</span>
          </div>
          <div className="book-bar__contact">
            <button
              aria-label="WhatsApp contact"
              className="home-book-baricon-btn book-bar__icon-btn"
            >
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
            </button>
          </div>
          <p className="book-bar__phone">+234 806 064 8413</p>
        </div>
      </aside>
      <section
        role="region"
        aria-label="Testimonials and press highlights"
        className="social-proof"
      >
        <div className="social-proof__grid">
          <article className="social-proof__feature">
            <svg
              width="48"
              xmlns="http://www.w3.org/2000/svg"
              height="48"
              viewBox="0 0 24 24"
              className="social-proof__quote-icon"
            >
              <path
                d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2zM5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
            <blockquote className="social-proof__quote">
              <span className="home-social-prooftext1">
                {' '}
                A sanctuary in Ibadan. Impeccable service, pristine pool, and
                evenings at Castle Rock that felt cinematic. We&apos;ll return.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              <footer className="home-social-proofattribution1">
                <cite>— Amaka O., Lagos</cite>
              </footer>
            </blockquote>
          </article>
          <article className="social-proof__card">
            <svg
              width="24"
              xmlns="http://www.w3.org/2000/svg"
              height="24"
              viewBox="0 0 24 24"
              className="social-proof__star"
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
            <blockquote className="social-proof__quote">
              <span className="home-social-prooftext2">
                {' '}
                The Executive Suite redefined comfort. Breakfast on the terrace,
                flawless staff, and a spa experience that melted our stress
                away.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              <footer className="home-social-proofattribution2">
                <cite>— Jonathan M., Abuja</cite>
              </footer>
            </blockquote>
          </article>
          <article className="social-proof__card">
            <svg
              width="24"
              xmlns="http://www.w3.org/2000/svg"
              height="24"
              viewBox="0 0 24 24"
              className="social-proof__star"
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
            <blockquote className="social-proof__quote">
              <span className="home-social-prooftext3">
                {' '}
                Macfoster&apos;s tasting menu is exceptional — inventive dishes
                and perfect wine pairings. The lounge came alive after 10 PM.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              <footer className="home-social-proofattribution3">
                <cite>— Ife A., Port Harcourt</cite>
              </footer>
            </blockquote>
          </article>
        </div>
        <div className="social-proof__press">
          <h3 className="social-proof__press-title">Press &amp; Accolades</h3>
          <p className="social-proof__press-text">
            {' '}
            Featured in Nigeria Travel Weekly — &apos;Top Luxury Escapes in
            2025&apos; • Awarded &apos;Best Boutique Resort Design&apos; by West
            Africa Hospitality Awards
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </p>
        </div>
        <div className="social-proof__trust">
          <div className="trust-badge">
            <svg
              width="20"
              xmlns="http://www.w3.org/2000/svg"
              height="20"
              viewBox="0 0 24 24"
            >
              <path
                d="M20 6L9 17l-5-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
            <span>24/7 Front Desk</span>
          </div>
          <div className="trust-badge">
            <svg
              width="20"
              xmlns="http://www.w3.org/2000/svg"
              height="20"
              viewBox="0 0 24 24"
            >
              <path
                d="M20 6L9 17l-5-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
            <span>Verified Reviews</span>
          </div>
          <div className="trust-badge">
            <svg
              width="20"
              xmlns="http://www.w3.org/2000/svg"
              height="20"
              viewBox="0 0 24 24"
            >
              <path
                d="M20 6L9 17l-5-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
            <span>Secure Booking</span>
          </div>
          <div className="trust-badge">
            <svg
              width="20"
              xmlns="http://www.w3.org/2000/svg"
              height="20"
              viewBox="0 0 24 24"
            >
              <path
                d="M20 6L9 17l-5-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
            <span>Clear Cancellation</span>
          </div>
        </div>
      </section>
      <Footer></Footer>
    </div>
  )
}

export default Home
