import React from 'react'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import Footer from '../components/footer'
import './experiences.css'

const Experiences = (props) => {
  return (
    <div className="experiences-container1">
      <Helmet>
        <title>Experiences - Oxygen Orbis</title>
        <meta property="og:title" content="Experiences - Oxygen Orbis" />
      </Helmet>
      <Navigation navigationId="Navigation"></Navigation>
      <div className="experiences-container2">
        <div className="experiences-container3">
          <Script
            html={`<style>
        @keyframes fadeSlideUp {to {transform: translateY(0);
opacity: 1;}}@keyframes fadeIn {from {opacity: 0;}
to {opacity: 1;}}
        </style> `}
          ></Script>
        </div>
      </div>
      <div className="experiences-container4">
        <div className="experiences-container5">
          <Script
            html={`<style>
@media (prefers-reduced-motion: reduce) {
*, *::before, *::after {
  animation-duration: 0ms !important;
  transition-duration: 0ms !important;
}
.feature-image, .tile-image, .hero-image, .dish-image, .boutique-image, .gallery-item img {
  transform: none !important;
}
.secondary-tile:hover, .dish-tile:hover, .resident-card:hover, .experience-tile:hover {
  transform: none;
}
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="experiences-container6">
        <div className="experiences-container7">
          <Script
            html={`<script defer data-name="experiences-interactions">
(function(){
  // Secondary tile interactions
  const secondaryTiles = document.querySelectorAll(".secondary-tile")

  secondaryTiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      const isExpanded = tile.getAttribute("aria-expanded") === "true"
      tile.setAttribute("aria-expanded", !isExpanded)
    })

    tile.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        const isExpanded = tile.getAttribute("aria-expanded") === "true"
        tile.setAttribute("aria-expanded", !isExpanded)
      }
    })
  })

  // Sound toggle functionality
  const soundToggle = document.querySelector(".btn-sound-toggle")
  if (soundToggle) {
    soundToggle.addEventListener("click", () => {
      const isPressed = soundToggle.getAttribute("aria-pressed") === "true"
      soundToggle.setAttribute("aria-pressed", !isPressed)

      const btnText = soundToggle.querySelector(".btn-text")
      if (btnText) {
        btnText.textContent = isPressed ? "Listen" : "Pause"
      }
    })
  }

  // Parallax effect on scroll for feature images
  const featureImage = document.querySelector(".feature-image")
  const boutiquImage = document.querySelector(".boutique-image")

  function handleParallax() {
    const scrolled = window.pageYOffset

    if (featureImage) {
      const rect = featureImage.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const offset = (rect.top - window.innerHeight) * 0.15
        featureImage.style.transform = \`translateY(\${offset}px)\`
      }
    }

    if (boutiquImage) {
      const rect = boutiquImage.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const offset = (rect.top - window.innerHeight) * 0.1
        boutiquImage.style.transform = \`translateY(\${offset}px) scale(1.02)\`
      }
    }
  }

  // Respect reduced motion preference
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches

  if (!prefersReducedMotion) {
    window.addEventListener("scroll", handleParallax, { passive: true })
  }

  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const fadeElements = document.querySelectorAll(
    ".dish-tile, .resident-card, .experience-tile, .gallery-item"
  )

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "0"
        entry.target.style.transform = "translateY(20px)"

        setTimeout(() => {
          entry.target.style.transition = \`opacity \${getComputedStyle(
            document.documentElement
          ).getPropertyValue("--animation-duration-slow")} \${getComputedStyle(
            document.documentElement
          ).getPropertyValue(
            "--animation-curve-primary"
          )}, transform \${getComputedStyle(
            document.documentElement
          ).getPropertyValue("--animation-duration-slow")} \${getComputedStyle(
            document.documentElement
          ).getPropertyValue("--animation-curve-primary")}\`
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
        }, 100)

        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  if (!prefersReducedMotion) {
    fadeElements.forEach((el) => observer.observe(el))
  }

  // Quick view accordion functionality
  const quickViewItems = document.querySelectorAll(".quick-view-item")

  quickViewItems.forEach((item) => {
    item.addEventListener("click", () => {
      const isExpanded = item.getAttribute("aria-expanded") === "true"

      quickViewItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.setAttribute("aria-expanded", "false")
        }
      })

      item.setAttribute("aria-expanded", !isExpanded)
    })
  })

  // Smooth scroll for quick links
  const quickLinks = document.querySelectorAll(".quick-link")

  quickLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()
      const targetId = link.getAttribute("href")
      const targetElement = document.querySelector(targetId)

      if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        })
      }
    })
  })
})()
</script>`}
          ></Script>
        </div>
      </div>
      <section
        id="tea-garden-section"
        aria-labelledby="tea-title"
        className="tea-garden-tiles"
      >
        <div className="tea-garden-container">
          <div className="tea-garden-grid">
            <article className="feature-tile">
              <img
                alt="Elegant outdoor tea service with champagne and pastries"
                src="https://images.pexels.com/photos/7245429/pexels-photo-7245429.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                loading="lazy"
                className="feature-image"
              />
              <div aria-hidden="true" className="tile-scrim"></div>
              <div className="feature-content">
                <div aria-hidden="true" className="feature-icon">
                  <svg
                    width="48"
                    xmlns="http://www.w3.org/2000/svg"
                    height="48"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8c0 5.5-4.78 10-10 10"></path>
                      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                    </g>
                  </svg>
                </div>
                <h2 id="tea-title" className="feature-headline">
                  Tea Garden
                </h2>
                <p className="feature-tagline">A Serene Afternoon Retreat</p>
                <p className="feature-description">
                  {' '}
                  Step into the Tea Garden: a secluded, sun‑dappled terrace
                  where curated blends, botanical infusions, and delicate
                  patisserie meet slow conversation. Designed for moments of
                  quiet luxury.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="feature-cta-group experiences-feature-cta-group">
                  <button
                    aria-label="Reserve Tea Garden experience"
                    className="btn-primary btn"
                  >
                    {' '}
                    Reserve the Garden
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </button>
                  <button
                    aria-label="Toggle ambient garden sounds"
                    aria-pressed="false"
                    className="btn-sound-toggle"
                  >
                    <svg
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span className="btn-text">Listen</span>
                  </button>
                </div>
              </div>
            </article>
            <div className="secondary-tiles">
              <article
                role="button"
                tabindex="0"
                aria-expanded="false"
                className="secondary-tile"
              >
                <img
                  alt="Vintage tea service with chamomile tea and ornate jewelry"
                  src="https://images.pexels.com/photos/4974545/pexels-photo-4974545.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                  className="tile-image"
                />
                <div aria-hidden="true" className="tile-scrim"></div>
                <div className="tile-caption">
                  <h3 className="tile-headline">Afternoon Ritual</h3>
                  <p className="tile-summary">
                    {' '}
                    Elevated tea service featuring three house blends, warm
                    scones, and a guided tasting card that educates and
                    delights.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </article>
              <article
                role="button"
                tabindex="0"
                aria-expanded="false"
                className="secondary-tile"
              >
                <img
                  alt="Elegant terrace table with fresh peonies and tea setting"
                  src="https://images.pexels.com/photos/7245414/pexels-photo-7245414.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                  className="tile-image"
                />
                <div aria-hidden="true" className="tile-scrim"></div>
                <div className="tile-caption">
                  <h3 className="tile-headline">Sunset Tea &amp; Cocktails</h3>
                  <p className="tile-summary">
                    {' '}
                    Transition from calm to glow with twilight pours—tea‑infused
                    aperitifs and smoky herbal cocktails prepared by our
                    mixologists.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
      <section
        id="boutique-salon-section"
        aria-labelledby="boutique-title"
        className="boutique-salon"
      >
        <div className="boutique-salon-container">
          <div className="boutique-salon-grid">
            <article className="boutique-tile">
              <img
                alt="Stylish boutique interior with modern fashion on display"
                src="https://images.pexels.com/photos/1884583/pexels-photo-1884583.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                loading="lazy"
                className="boutique-image"
              />
              <div aria-hidden="true" className="boutique-scrim"></div>
              <div className="boutique-content">
                <div aria-hidden="true" className="boutique-icon">
                  <svg
                    width="48"
                    xmlns="http://www.w3.org/2000/svg"
                    height="48"
                    viewBox="0 0 24 24"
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
                </div>
                <h2 id="boutique-title" className="boutique-headline">
                  O2 Boutique
                </h2>
                <p className="boutique-caption">Curated Elegance</p>
                <p className="boutique-description">
                  {' '}
                  Discover a handpicked selection of ready‑to‑wear, resort
                  eveningwear, and locally crafted accessories. Each piece
                  blends international runway polish with Ibadan‑inspired
                  detail.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
            </article>
            <div className="salon-module">
              <div className="salon-header">
                <img
                  alt="Spacious contemporary hair salon interior"
                  src="https://images.pexels.com/photos/705255/pexels-photo-705255.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                  className="salon-image"
                />
              </div>
              <div className="salon-content">
                <h3 className="salon-title">O2 Salon</h3>
                <p className="salon-subtitle">
                  Signature Grooming &amp; Beauty
                </p>
                <p className="salon-description">
                  {' '}
                  Step into a serene grooming atelier offering precision
                  haircuts, bespoke styling, skincare rituals, and express
                  treatments tailored for travelers.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="service-list">
                  <div className="service-item">
                    <div className="service-info">
                      <span className="service-title">Precision Haircut</span>
                      <span className="service-detail">Expert styling</span>
                    </div>
                    <span className="service-pill">60 min</span>
                  </div>
                  <div className="service-item">
                    <div className="service-info">
                      <span className="service-title">Skincare Ritual</span>
                      <span className="service-detail">Luxury products</span>
                    </div>
                    <span className="service-pill">45 min</span>
                  </div>
                  <div className="service-item">
                    <div className="service-info">
                      <span className="service-title">Couples Package</span>
                      <span className="service-detail">VIP experience</span>
                    </div>
                    <span className="service-pill">90 min</span>
                  </div>
                </div>
                <a
                  href="tel:+2348060648413"
                  aria-label="Book O2 Salon appointment"
                  className="experiences-btn2 btn-primary btn-lg btn"
                >
                  {' '}
                  Book Styling &amp; Grooming
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </a>
                <p className="salon-note">
                  {' '}
                  Complimentary refreshments and priority same‑day service for
                  resort guests.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="animal-spot-section"
        aria-labelledby="animal-title"
        className="animal-spot"
      >
        <div className="animal-spot-container">
          <div
            role="region"
            aria-label="Animal Spot Gallery"
            aria-roledescription="carousel"
            className="animal-hero"
          >
            <img
              alt="Pair of gibbons relaxing on wooden platform at sanctuary"
              src="https://images.pexels.com/photos/918599/pexels-photo-918599.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
              loading="lazy"
              className="animal-hero-image"
            />
            <div aria-hidden="true" className="animal-hero-scrim"></div>
            <div className="animal-hero-content">
              <div aria-hidden="true" className="animal-icon">
                <svg
                  width="64"
                  xmlns="http://www.w3.org/2000/svg"
                  height="64"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle r="2" cx="11" cy="4"></circle>
                    <circle r="2" cx="18" cy="8"></circle>
                    <circle r="2" cx="20" cy="16"></circle>
                    <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z"></path>
                  </g>
                </svg>
              </div>
              <h2 id="animal-title" className="animal-hero-headline">
                Animal Spot
              </h2>
              <p className="animal-hero-tagline">
                {' '}
                Intimate Encounters, Curated for Families
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
          </div>
          <div className="animal-main">
            <div className="animal-gallery">
              <div className="gallery-item">
                <img
                  alt="Giraffe in lush tropical national park"
                  src="https://images.pexels.com/photos/5745292/pexels-photo-5745292.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                />
              </div>
              <div className="gallery-item">
                <img
                  alt="Vibrant scarlet macaws in sanctuary"
                  src="https://images.pexels.com/photos/2013805/pexels-photo-2013805.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                />
              </div>
              <div className="gallery-item">
                <img
                  alt="Ring-tailed lemur portrait with striking orange eyes"
                  src="https://images.pexels.com/photos/25185782/pexels-photo-25185782.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                />
              </div>
              <div className="gallery-item">
                <img
                  alt="Group of flamingos in natural habitat"
                  src="https://images.pexels.com/photos/28832414/pexels-photo-28832414.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                />
              </div>
            </div>
            <aside className="animal-info">
              <h3 className="info-title">Experience Highlights</h3>
              <p className="info-description">
                {' '}
                Step into a serene, well‑supervised nature corner where gentle
                curiosity meets refined presentation. A thoughtfully designed
                mini‑sanctuary showcasing local wildlife in tidy, safe habitats.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <div className="info-features">
                <div className="feature-point">
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <div>
                    <strong>Curated photo moments</strong>
                    <p>
                      {' '}
                      Subtle warm lighting and elegant natural backdrops create
                      effortless, shareable images.
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </p>
                  </div>
                </div>
              </div>
              <div className="safety-note">
                <span className="note-badge">Important</span>
                <p>
                  {' '}
                  Children must be accompanied at all times. Interaction rules
                  are enforced to protect guests and wildlife.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
            </aside>
          </div>
          <div className="resident-cards">
            <article className="resident-card">
              <img
                alt="Sloth hanging on branch indoors"
                src="https://images.pexels.com/photos/7699133/pexels-photo-7699133.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                loading="lazy"
                className="resident-image"
              />
              <div className="resident-content">
                <h4 className="resident-name">Two Tortoises</h4>
                <p className="resident-note">
                  {' '}
                  Ancient companions offering gentle calm and photo‑ready
                  moments for young visitors.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <span className="visitor-badge">Gentle &amp; Safe</span>
              </div>
            </article>
            <article className="resident-card">
              <img
                alt="Playful gibbons at sanctuary"
                src="https://images.pexels.com/photos/918599/pexels-photo-918599.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                loading="lazy"
                className="resident-image"
              />
              <div className="resident-content">
                <h4 className="resident-name">Two friendly Monkeys</h4>
                <p className="resident-note">
                  {' '}
                  Playful energy and acrobatic charm that delights children and
                  families alike.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <span className="visitor-badge">Supervised Viewing</span>
              </div>
            </article>
            <article className="resident-card">
              <img
                alt="Serene white tiger in jungle habitat"
                src="https://images.pexels.com/photos/15398110/pexels-photo-15398110.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                loading="lazy"
                className="resident-image"
              />
              <div className="resident-content">
                <h4 className="resident-name">Three  caged Crocodiles</h4>
                <p className="resident-note">
                  {' '}
                  Glass‑pane viewing offers an immersive yet completely safe
                  encounter with ancient predators.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <span className="visitor-badge">Safe Distance</span>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        id="experiences-overview-section"
        aria-labelledby="overview-title"
        className="experiences-overview"
      >
        <div className="experiences-container">
          <div className="experiences-grid">
            <div className="experiences-tiles">
              <article className="experience-tile tile-featured">
                <img
                  alt="Charming outdoor brunch with champagne and florals"
                  src="https://images.pexels.com/photos/7245425/pexels-photo-7245425.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                  className="tile-image"
                />
                <div aria-hidden="true" className="tile-scrim"></div>
                <div className="tile-caption">
                  <h3 className="tile-headline">Curated Moments of Leisure</h3>
                </div>
              </article>
              <article className="experience-tile">
                <img
                  alt="Juicy skewers on hot grill with flames"
                  src="https://images.pexels.com/photos/28215120/pexels-photo-28215120.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                  className="tile-image"
                />
                <div aria-hidden="true" className="tile-scrim"></div>
                <div className="tile-caption">
                  <h3 className="tile-headline">Flame‑Kissed Cuisine</h3>
                </div>
              </article>
              <article className="experience-tile">
                <img
                  alt="Chic boutique with handbags and shoes display"
                  src="https://images.pexels.com/photos/135620/pexels-photo-135620.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                  className="tile-image"
                />
                <div aria-hidden="true" className="tile-scrim"></div>
                <div className="tile-caption">
                  <h3 className="tile-headline">Boutique &amp; Beauty</h3>
                </div>
              </article>
              <article className="experience-tile">
                <img
                  alt="Vibrant flamingo in natural setting"
                  src="https://images.pexels.com/photos/2649910/pexels-photo-2649910.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                  className="tile-image"
                />
                <div aria-hidden="true" className="tile-scrim"></div>
                <div className="tile-caption">
                  <h3 className="tile-headline">Wildlife Encounters</h3>
                </div>
              </article>
            </div>
            <div className="experiences-summary">
              <div className="summary-panel">
                <h2 id="overview-title" className="summary-headline">
                  {' '}
                  Experiences Overview
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h2>
                <p className="summary-body">
                  {' '}
                  Discover curated moments of leisure and local charm —
                  signature experiences designed to elevate every stay at Oxygen
                  Orbis Resort. From tranquil gardens to vibrant nights, each
                  offering is crafted with thoughtful detail, premium service,
                  and photo‑ready settings.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="quick-links1">
                  <h3 className="quick-links-title">Quick Links</h3>
                  <a href="#Navigation">
                    <div
                      aria-label="Navigate to Tea Garden section"
                      className="quick-link"
                    >
                      <svg
                        width="20"
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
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
                          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8c0 5.5-4.78 10-10 10"></path>
                          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                        </g>
                      </svg>
                      <span>Tea Garden</span>
                    </div>
                  </a>
                  <a href="#Navigation">
                    <div
                      aria-label="Navigate to Pick n Go Grill section"
                      className="experiences-quick-link2 quick-link"
                    >
                      <svg
                        width="20"
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0a5 5 0 0 1 1-3a1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>Pick n Go Grill</span>
                    </div>
                  </a>
                  <a href="#Navigation">
                    <div
                      aria-label="Navigate to O2 Boutique &amp; Salon section"
                      className="quick-link"
                    >
                      <svg
                        width="20"
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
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
                          <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4"></path>
                          <circle r="2" cx="4" cy="20"></circle>
                        </g>
                      </svg>
                      <span>O2 Boutique &amp; Salon</span>
                    </div>
                  </a>
                  <a href="#animal-spot-section">
                    <div
                      aria-label="Navigate to Animal Spot section"
                      className="quick-link"
                    >
                      <svg
                        width="20"
                        xmlns="http://www.w3.org/2000/svg"
                        height="20"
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
                          <circle r="2" cx="11" cy="4"></circle>
                          <circle r="2" cx="18" cy="8"></circle>
                          <circle r="2" cx="20" cy="16"></circle>
                          <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z"></path>
                        </g>
                      </svg>
                      <span>Animal Spot</span>
                    </div>
                  </a>
                </div>
                <button
                  aria-label="Book your stay with experiences"
                  aria-expanded="false"
                  className="btn-xl btn-primary btn-book btn experiences-btn-book"
                >
                  <svg
                    width="24"
                    xmlns="http://www.w3.org/2000/svg"
                    height="24"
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
                      <path d="M8 2v4m8-4v4"></path>
                      <rect x="3" y="4" rx="2" width="18" height="18"></rect>
                      <path d="M3 10h18"></path>
                    </g>
                  </svg>
                  <span>
                    {' '}
                    Book Your Stay
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </button>
                <p className="summary-promise">
                  {' '}
                  Oxygen Orbis Resort guarantees premium safety, hygiene, and
                  personalised attention across all experiences. Expect refined
                  presentation, expertly trained staff, and exclusive touches.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer></Footer>
    </div>
  )
}

export default Experiences
