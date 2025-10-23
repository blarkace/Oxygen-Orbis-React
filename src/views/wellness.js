import React from 'react'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import Footer from '../components/footer'
import './wellness.css'

const Wellness = (props) => {
  return (
    <div className="wellness-container1">
      <Helmet>
        <title>Wellness - Oxygen Orbis</title>
        <meta property="og:title" content="Wellness - Oxygen Orbis" />
      </Helmet>
      <Navigation></Navigation>
      <div className="wellness-container2">
        <div className="wellness-container3">
          <Script
            html={`<style>
        @keyframes heroContentSlide {to {opacity: 1;
transform: translateY(0);}}@keyframes fadeSlideIn {to {opacity: 1;
transform: translateY(0);}}@keyframes ctaPanelReveal {to {opacity: 1;
transform: translateY(0);}}
        </style> `}
          ></Script>
        </div>
      </div>
      <div className="wellness-container4">
        <div className="wellness-container5">
          <Script
            html={`<style>
@media (prefers-reduced-motion: reduce) {
.hero-wellness__content, .hero-wellness__ctas .btn, .hero-wellness__theme-toggle, .hero-wellness__floating-book {
  animation: none;
  transition: none;
}
}
@media (prefers-reduced-motion: reduce) {
.services-wellness__panel, .testimonial-card, .cta-wellness__panel, .price-row, .service-card, .gallery-wellness__tile {
  animation: none;
  transition: none;
}
.hero-wellness__video {
  animation-play-state: paused;
}
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="wellness-container6">
        <div className="wellness-container7">
          <Script
            html={`<script defer data-name="wellness-page">
(function(){
  // Theme Toggle
  const themeToggle = document.getElementById("theme-toggle")
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const html = document.documentElement
      const currentTheme = html.getAttribute("data-theme") || "light"
      const newTheme = currentTheme === "light" ? "dark" : "light"
      html.setAttribute("data-theme", newTheme)
      this.setAttribute("aria-pressed", newTheme === "dark" ? "true" : "false")
    })
  }

  // Services Panel Intersection Observer
  const servicesPanels = document.querySelectorAll(".services-wellness__panel")
  const panelObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible")
        }
      })
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    }
  )

  servicesPanels.forEach((panel) => panelObserver.observe(panel))

  // Testimonials Carousel
  const track = document.getElementById("testimonials-track")
  const cards = document.querySelectorAll(".testimonial-card")
  const dots = document.querySelectorAll(".carousel__dot")
  const prevBtn = document.querySelector(".carousel__btn--prev")
  const nextBtn = document.querySelector(".carousel__btn--next")
  const statusEl = document.querySelector(".carousel__status")

  let currentIndex = 0
  const totalCards = cards.length

  function updateCarousel(index) {
    currentIndex = index

    // Update active card
    cards.forEach((card, i) => {
      if (i === index) {
        card.classList.add("testimonial-card--active")
      } else {
        card.classList.remove("testimonial-card--active")
      }
    })

    // Update dots
    dots.forEach((dot, i) => {
      if (i === index) {
        dot.classList.add("carousel__dot--active")
        dot.setAttribute("aria-selected", "true")
      } else {
        dot.classList.remove("carousel__dot--active")
        dot.setAttribute("aria-selected", "false")
      }
    })

    // Update status for screen readers
    if (statusEl) {
      statusEl.textContent = \`Showing testimonial \${index + 1} of \${totalCards}\`
    }

    // Move track
    const offset =
      -index * (cards[0].offsetWidth + parseInt(getComputedStyle(track).gap))
    track.style.transform = \`translateX(\${offset}px)\`
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const newIndex = currentIndex > 0 ? currentIndex - 1 : totalCards - 1
      updateCarousel(newIndex)
    })
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const newIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0
      updateCarousel(newIndex)
    })
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      updateCarousel(index)
    })
  })

  // Auto-advance testimonials
  let autoAdvanceInterval = setInterval(() => {
    const newIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0
    updateCarousel(newIndex)
  }, 5000)

  // Pause auto-advance on hover
  const carousel = document.querySelector(".testimonials-wellness__carousel")
  if (carousel) {
    carousel.addEventListener("mouseenter", () => {
      clearInterval(autoAdvanceInterval)
    })

    carousel.addEventListener("mouseleave", () => {
      autoAdvanceInterval = setInterval(() => {
        const newIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0
        updateCarousel(newIndex)
      }, 5000)
    })
  }

  // Keyboard navigation for carousel
  if (carousel) {
    carousel.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault()
        const newIndex = currentIndex > 0 ? currentIndex - 1 : totalCards - 1
        updateCarousel(newIndex)
      } else if (e.key === "ArrowRight") {
        e.preventDefault()
        const newIndex = currentIndex < totalCards - 1 ? currentIndex + 1 : 0
        updateCarousel(newIndex)
      }
    })
  }

  // Gallery parallax effect
  const galleryHero = document.querySelector(".gallery-wellness__hero-image")
  if (galleryHero) {
    window.addEventListener("scroll", () => {
      const scrolled = window.pageYOffset
      const heroTop = galleryHero.parentElement.offsetTop
      const heroHeight = galleryHero.parentElement.offsetHeight

      if (
        scrolled > heroTop - window.innerHeight &&
        scrolled < heroTop + heroHeight
      ) {
        const parallaxValue = (scrolled - heroTop) * 0.3
        galleryHero.style.transform = \`translateY(\${parallaxValue}px)\`
      }
    })
  }

  // Smooth scroll for internal links
  const internalLinks = document.querySelectorAll('a[href^="#"]')
  internalLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href")
      if (href === "#" || href === "") return

      const target = document.querySelector(href)
      if (target) {
        e.preventDefault()
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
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
        id="hero-wellness"
        role="region"
        aria-labelledby="hero-heading"
        className="hero-wellness"
      >
        <div className="hero-wellness__container">
          <div className="hero-wellness__visual">
            <video
              src="https://videos.pexels.com/video-files/5979940/5979940-hd_1080_2048_24fps.mp4"
              loop="true"
              muted="true"
              autoPlay="true"
              aria-hidden="true"
              playsInline="true"
              className="hero-wellness__video"
            ></video>
            <div aria-hidden="true" className="hero-wellness__scrim"></div>
          </div>
          <div className="hero-wellness__content">
            <div className="hero-wellness__text">
              <h1
                id="hero-heading"
                className="hero-title hero-wellness__headline"
              >
                {' '}
                Wellness &amp; Relaxation
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </h1>
              <p className="hero-subtitle hero-wellness__subhead">
                {' '}
                Rejuvenate Body, Mind, and Senses
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <p className="hero-wellness__body">
                {' '}
                Step into Oxygen Orbis&apos; curated wellness sanctuary: a
                seamless trio of spa rituals, a fully equipped fitness atelier,
                and a sun-kissed poolside retreat. Designed for discreet luxury
                and effortless recovery, each space blends refined materials,
                quiet technology, and restorative design to deliver a complete
                sense of renewal.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
            <div className="hero-wellness__ctas">
              <a href="#spa-booking">
                <div className="btn-primary btn">
                  <span>Book a Spa Treatment</span>
                </div>
              </a>
              <a href="#poolside-booking">
                <div className="btn-secondary btn">
                  <span>
                    {' '}
                    Reserve a Cabana
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
              </a>
              <a href="#gym-booking">
                <div className="btn-accent btn">
                  <span>Personal Training</span>
                </div>
              </a>
            </div>
          </div>
        </div>
        <button
          id="theme-toggle"
          type="button"
          aria-label="Toggle theme"
          aria-pressed="false"
          className="hero-wellness__theme-toggle"
        >
          <svg
            width="24"
            xmlns="http://www.w3.org/2000/svg"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="theme-toggle__icon theme-toggle__icon--sun"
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
          <svg
            width="24"
            xmlns="http://www.w3.org/2000/svg"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="wellness-theme-toggleicon2"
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
        </button>
        <a href="#cta-booking">
          <div
            aria-label="Quick book your stay"
            className="hero-wellness__floating-book"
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
            <span>Book</span>
          </div>
        </a>
      </section>
      <section
        id="gallery-wellness"
        aria-labelledby="gallery-heading"
        className="gallery-wellness"
      >
        <div className="gallery-wellness__container">
          <header className="gallery-wellness__header">
            <h2 id="gallery-heading" className="section-title">
              Visual Journey
            </h2>
            <p className="section-subtitle">
              {' '}
              A curated glimpse into our wellness sanctuary
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </header>
          <div className="gallery-wellness__hero">
            <img
              alt="Serene head massage therapy session at Oxygen Orbis spa"
              src="https://images.pexels.com/photos/6663371/pexels-photo-6663371.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
              className="gallery-wellness__hero-image"
            />
            <div
              aria-hidden="true"
              className="gallery-wellness__hero-scrim"
            ></div>
            <div className="gallery-wellness__hero-content">
              <h3 className="gallery-wellness__hero-title">
                Experience Restoration
              </h3>
              <p className="gallery-wellness__hero-caption">
                {' '}
                High-resolution imagery that invites calm and indulgence
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
          </div>
          <div className="gallery-wellness__masonry">
            <article
              aria-labelledby="tile-1-title"
              className="gallery-wellness__tile"
            >
              <img
                alt="Professional therapeutic back massage at spa"
                src="https://images.pexels.com/photos/6560289/pexels-photo-6560289.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                loading="lazy"
              />
              <div className="gallery-wellness__tile-reveal">
                <h4 id="tile-1-title" className="tile-reveal__title">
                  {' '}
                  Signature Massage
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h4>
                <p className="tile-reveal__meta">
                  Renew &amp; Balance — 90 mins
                </p>
                <a href="#spa-booking">
                  <div
                    aria-label="Book signature massage"
                    className="tile-reveal__link"
                  >
                    <span>
                      {' '}
                      Book Now
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </a>
              </div>
            </article>
            <article
              aria-labelledby="tile-2-title"
              className="gallery-wellness__tile"
            >
              <img
                alt="Hot stone massage therapy for deep relaxation"
                src="https://images.pexels.com/photos/6187657/pexels-photo-6187657.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                loading="lazy"
              />
              <div className="gallery-wellness__tile-reveal">
                <h4 id="tile-2-title" className="tile-reveal__title">
                  Hot Stone Ritual
                </h4>
                <p className="tile-reveal__meta">Deep Release — 75 mins</p>
                <a href="#spa-booking">
                  <div
                    aria-label="Book hot stone ritual"
                    className="tile-reveal__link"
                  >
                    <span>
                      {' '}
                      Book Now
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </a>
              </div>
            </article>
            <article
              aria-labelledby="tile-3-title"
              className="gallery-wellness__tile"
            >
              <img
                alt="State-of-the-art fitness equipment in luxury gym"
                src="https://images.pexels.com/photos/34360425/pexels-photo-34360425.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                loading="lazy"
              />
              <div className="gallery-wellness__tile-reveal">
                <h4 id="tile-3-title" className="tile-reveal__title">
                  Fitness Studio
                </h4>
                <p className="tile-reveal__meta">Personal Training Available</p>
                <a href="#gym-booking">
                  <div
                    aria-label="Book personal training"
                    className="tile-reveal__link"
                  >
                    <span>
                      {' '}
                      Learn More
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </a>
              </div>
            </article>
            <article
              aria-labelledby="tile-4-title"
              className="gallery-wellness__tile"
            >
              <img
                alt="Poolside palms at golden hour sunset"
                src="https://images.pexels.com/photos/2983472/pexels-photo-2983472.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                loading="lazy"
              />
              <div className="gallery-wellness__tile-reveal">
                <h4 id="tile-4-title" className="tile-reveal__title">
                  Golden Hour
                </h4>
                <p className="tile-reveal__meta">
                  Poolside cocktails &amp; sunset views
                </p>
                <a href="#poolside-booking">
                  <div
                    aria-label="Reserve poolside experience"
                    className="tile-reveal__link"
                  >
                    <span>
                      {' '}
                      Reserve
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </a>
              </div>
            </article>
            <article
              aria-labelledby="tile-5-title"
              className="gallery-wellness__tile"
            >
              <img
                alt="Calming head massage in peaceful spa environment"
                src="https://images.pexels.com/photos/5659015/pexels-photo-5659015.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                loading="lazy"
              />
              <div className="gallery-wellness__tile-reveal">
                <h4 id="tile-5-title" className="tile-reveal__title">
                  Aromatherapy
                </h4>
                <p className="tile-reveal__meta">
                  Restore &amp; Calm — 60 mins
                </p>
                <a href="#spa-booking">
                  <div
                    aria-label="Book aromatherapy session"
                    className="tile-reveal__link"
                  >
                    <span>
                      {' '}
                      Book Now
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </a>
              </div>
            </article>
            <article
              aria-labelledby="tile-6-title"
              className="gallery-wellness__tile"
            >
              <img
                alt="Luxury poolside dining setup at resort"
                src="https://images.pexels.com/photos/2291624/pexels-photo-2291624.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                loading="lazy"
              />
              <div className="gallery-wellness__tile-reveal">
                <h4 id="tile-6-title" className="tile-reveal__title">
                  Poolside Dining
                </h4>
                <p className="tile-reveal__meta">
                  Gourmet light bites &amp; craft cocktails
                </p>
                <a href="#poolside-booking">
                  <div
                    aria-label="View poolside menu"
                    className="tile-reveal__link"
                  >
                    <span>
                      {' '}
                      View Menu
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </a>
              </div>
            </article>
          </div>
          <div className="gallery-wellness__footer-cta">
            <h3 className="gallery-wellness__footer-title">
              {' '}
              Explore Treatments &amp; Reserve
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </h3>
            <a href="#cta-booking">
              <div className="btn-primary btn-lg btn">
                <span>
                  {' '}
                  Book Your Experience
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
      </section>
      <section
        id="pricing-wellness"
        aria-labelledby="pricing-heading"
        className="pricing-wellness"
      >
        <div className="pricing-wellness__container">
          <header className="pricing-wellness__header">
            <h2 id="pricing-heading" className="section-title">
              Transparent Pricing
            </h2>
            <p className="section-subtitle">
              {' '}
              Select single-entry passes or curated wellness packages
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </header>
          <div className="pricing-wellness__grid">
            <article
              aria-labelledby="featured-title"
              className="pricing-wellness__featured"
            >
              <div className="featured__visual">
                <img
                  alt="Luxury poolside cabana at sunset for wellness suite experience"
                  src="https://images.pexels.com/photos/261156/pexels-photo-261156.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="featured__visual-overlay"
                ></div>
              </div>
              <div className="featured__content">
                <h3 id="featured-title" className="featured__title">
                  {' '}
                  Wellness Suite Day
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="featured__price">₦95,000</p>
                <ul className="featured__benefits">
                  <li>
                    <svg
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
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
                      Private poolside cabana
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </li>
                  <li>
                    <svg
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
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
                      Full spa ritual for two
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </li>
                  <li>
                    <svg
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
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
                      Personal trainer session
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </li>
                  <li>
                    <svg
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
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
                      Gourmet wellness platter
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </li>
                </ul>
                <a href="#wellness-suite-booking">
                  <div
                    aria-label="Book Wellness Suite Day"
                    className="btn-primary btn-lg btn"
                  >
                    <span>
                      {' '}
                      Book Now
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </a>
              </div>
            </article>
            <div role="list" className="pricing-wellness__list">
              <article role="listitem" className="price-row">
                <div className="price-row__info">
                  <h4 className="price-row__title">
                    Day Pass — Pool &amp; Sunroom
                  </h4>
                  <p className="price-row__meta">
                    {' '}
                    Towel service, sun-lounge, signature cocktail
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
                <div className="price-row__action">
                  <span className="price-row__price">₦8,500</span>
                  <a href="#day-pass-booking">
                    <div className="btn-sm btn-outline btn">
                      <span>Book</span>
                    </div>
                  </a>
                </div>
              </article>
              <article role="listitem" className="price-row">
                <div className="price-row__info">
                  <h4 className="price-row__title">
                    Gym Access — Single Visit
                  </h4>
                  <p className="price-row__meta">
                    {' '}
                    Full equipment use, towel, electrolyte water
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
                <div className="price-row__action">
                  <span className="price-row__price">₦3,000</span>
                  <a href="#gym-booking">
                    <div className="btn-sm btn-outline btn">
                      <span>Book</span>
                    </div>
                  </a>
                </div>
              </article>
              <article role="listitem" className="price-row">
                <div className="price-row__info">
                  <h4 className="price-row__title">Spa Express — 45 min</h4>
                  <p className="price-row__meta">
                    {' '}
                    Back massage, reflexology, or express facial
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
                <div className="price-row__action">
                  <span className="price-row__price">₦12,500</span>
                  <a href="#spa-express-booking">
                    <div className="btn-sm btn-outline btn">
                      <span>
                        {' '}
                        Book
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                    </div>
                  </a>
                </div>
              </article>
              <article role="listitem" className="price-row">
                <div className="price-row__info">
                  <h4 className="price-row__title">
                    Signature Spa Ritual — 90 min
                  </h4>
                  <p className="price-row__meta">
                    {' '}
                    Aromatherapy massage, facial, scalp treatment
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
                <div className="price-row__action">
                  <span className="price-row__price">₦28,000</span>
                  <a href="#spa-ritual-booking">
                    <div className="btn-sm btn-outline btn">
                      <span>
                        {' '}
                        Book
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                    </div>
                  </a>
                </div>
              </article>
              <article role="listitem" className="price-row">
                <div className="price-row__info">
                  <h4 className="price-row__title">Couples Ritual — 120 min</h4>
                  <p className="price-row__meta">
                    {' '}
                    Side-by-side massage, private lounge, sparkling refreshment
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
                <div className="price-row__action">
                  <span className="price-row__price">₦52,000</span>
                  <a href="#couples-booking">
                    <div className="btn-sm btn-outline btn">
                      <span>Book</span>
                    </div>
                  </a>
                </div>
              </article>
              <article role="listitem" className="price-row">
                <div className="price-row__info">
                  <h4 className="price-row__title">Monthly Fitness Pass</h4>
                  <p className="price-row__meta">
                    {' '}
                    Unlimited gym, two classes/week, 10% spa discount
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
                <div className="price-row__action">
                  <span className="price-row__price">₦42,000</span>
                  <a href="#monthly-pass-booking">
                    <div className="btn-sm btn-outline btn">
                      <span>
                        {' '}
                        Book
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                    </div>
                  </a>
                </div>
              </article>
              <article role="listitem" className="price-row">
                <div className="price-row__info">
                  <h4 className="price-row__title">Family Pool Package</h4>
                  <p className="price-row__meta">
                    {' '}
                    2 adults + 2 children, snacks, priority cabana
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
                <div className="price-row__action">
                  <span className="price-row__price">₦18,000</span>
                  <a href="#family-booking">
                    <div className="btn-sm btn-outline btn">
                      <span>Book</span>
                    </div>
                  </a>
                </div>
              </article>
              <article role="listitem" className="price-row">
                <div className="price-row__info">
                  <h4 className="price-row__title">Personal Trainer</h4>
                  <p className="price-row__meta">
                    One-on-one session, per hour
                  </p>
                </div>
                <div className="price-row__action">
                  <span className="price-row__price">₦7,500</span>
                  <a href="#trainer-booking">
                    <div className="btn-sm btn-outline btn">
                      <span>Book</span>
                    </div>
                  </a>
                </div>
              </article>
              <article role="listitem" className="price-row">
                <div className="price-row__info">
                  <h4 className="price-row__title">In-room Massage</h4>
                  <p className="price-row__meta">
                    Private treatment in your suite
                  </p>
                </div>
                <div className="price-row__action">
                  <span className="price-row__price">₦10,000</span>
                  <a href="#inroom-booking">
                    <div className="btn-sm btn-outline btn">
                      <span>Book</span>
                    </div>
                  </a>
                </div>
              </article>
            </div>
          </div>
          <footer className="pricing-wellness__footer">
            <p className="pricing-wellness__note">
              {' '}
              All packages include complimentary WiFi, luxury toiletries, and
              tea garden access. Spa appointments require 24-hour cancellation
              notice.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <p className="pricing-wellness__contact">
              <span>
                {' '}
                For bespoke packages or corporate wellness enquiries:
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              <a href="mailto:bookings.oxygenorbis@gmail.com?subject=">
                <div>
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
              <span>
                {' '}
                or
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              <a href="tel:+2348060648413">
                <div>
                  <span>+234 806 064 8413</span>
                </div>
              </a>
            </p>
          </footer>
        </div>
      </section>
      <section
        id="cta-booking"
        role="region"
        aria-live="polite"
        aria-label="Book wellness experiences"
        className="cta-wellness"
      >
        <div className="cta-wellness__panel">
          <div className="cta-wellness__content">
            <h2 className="cta-wellness__headline">Indulge in Total Renewal</h2>
            <p className="cta-wellness__subhead">
              {' '}
              Reserve your spa ritual or private wellness session and let Oxygen
              Orbis curate a restorative escape tailored to you.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <p className="cta-wellness__body">
              {' '}
              Complimentary wellness consultation with every booking — allow our
              therapists to design a refined program that complements your stay.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <a href="#booking-form">
              <div className="btn-xl btn-primary btn">
                <span>
                  {' '}
                  Book Your Experience
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </div>
            </a>
          </div>
          <div className="cta-wellness__cards">
            <article
              aria-labelledby="service-spa-title"
              className="service-card"
            >
              <div aria-hidden="true" className="service-card__icon">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <div className="service-card__content">
                <h3 id="service-spa-title" className="service-card__title">
                  {' '}
                  Signature Spa Journey
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="service-card__meta">60 / 90 / 120 mins</p>
                <p className="service-card__desc">
                  {' '}
                  Aromatherapy, personalized massage, lounge access
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
            </article>
            <article
              aria-labelledby="service-fitness-title"
              className="service-card"
            >
              <div aria-hidden="true" className="service-card__icon">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829zM2.5 21.5l1.4-1.4M20.1 3.9l1.4-1.4M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829zM9.6 14.4l4.8-4.8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <div className="service-card__content">
                <h3 id="service-fitness-title" className="service-card__title">
                  {' '}
                  Private Wellness Sessions
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="service-card__meta">Flexible scheduling</p>
                <p className="service-card__desc">
                  {' '}
                  One-on-one training, guided recovery, sunrise yoga
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
            </article>
            <article
              aria-labelledby="service-pool-title"
              className="service-card"
            >
              <div aria-hidden="true" className="service-card__icon">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <div className="service-card__content">
                <h3 id="service-pool-title" className="service-card__title">
                  {' '}
                  Poolside Retreats
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="service-card__meta">Cabana reservations</p>
                <p className="service-card__desc">
                  {' '}
                  Chilled cocktails, sunbed service, private soundscapes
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
      </section>
      <Footer></Footer>
    </div>
  )
}

export default Wellness
