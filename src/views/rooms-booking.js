import React from 'react'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import Footer from '../components/footer'
import './rooms-booking.css'

const RoomsBooking = (props) => {
  return (
    <div className="rooms-booking-container1">
      <Helmet>
        <title>Rooms-Booking - Oxygen Orbis</title>
        <meta property="og:title" content="Rooms-Booking - Oxygen Orbis" />
      </Helmet>
      <Navigation></Navigation>
      <div className="rooms-booking-container2">
        <div className="rooms-booking-container3">
          <Script
            html={`<style>
        @keyframes heroFadeIn {from {opacity: 0;
transform: translateY(20px);}
to {opacity: 1;
transform: translateY(0);}}
        </style> `}
          ></Script>
        </div>
      </div>
      <div className="rooms-booking-container4">
        <div className="rooms-booking-container5">
          <Script
            html={`<style>
@media (prefers-reduced-motion: reduce) {
.hero__panel {
  animation: none;
  opacity: 1;
}
.room-preview-card:hover {
  transform: translateY(-4px);
}
}
@media (prefers-reduced-motion: reduce) {
.showcase__card:hover {
  transform: translateY(-4px);
}
.showcase__card:hover .showcase__card-media img {
  transform: none;
}
}
@media (prefers-reduced-motion: reduce) {
.inclusions__card:hover {
  transform: translateY(-4px);
}
}
@media (prefers-reduced-motion: reduce) {
.pricing__card:hover {
  transform: translateY(-4px);
}
}
@media (prefers-reduced-motion: reduce) {
.floating-cta:hover {
  transform: scale(1.05);
}
}
* {
  transition: background-color 0.3s ease, color 0.3s ease,
      border-color 0.3s ease;
}
button, a {
  transition: background-color 0.3s ease, color 0.3s ease,
      border-color 0.3s ease,
      transform var(--animation-duration-standard)
        var(--animation-curve-primary),
      box-shadow var(--animation-duration-standard)
        var(--animation-curve-primary);
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="rooms-booking-container6">
        <div className="rooms-booking-container7">
          <Script
            html={`<script defer data-name="rooms-and-booking">
(function(){
  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const fadeElements = document.querySelectorAll(
    ".showcase__card, .inclusions__card, .pricing__card, .availability__info-card"
  )

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
        }, index * 100)
        fadeObserver.unobserve(entry.target)
      }
    })
  }, observerOptions)

  fadeElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    fadeObserver.observe(el)
  })

  // Parallax effect for hero video
  const heroVideo = document.getElementById("hero")
  if (heroVideo) {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")

    if (!mediaQuery.matches) {
      let ticking = false

      window.addEventListener("scroll", () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset
            const heroHeight = heroVideo.offsetHeight

            if (scrolled < heroHeight) {
              const parallax = scrolled * 0.5
              heroVideo.style.transform = \`translateY(\${parallax}px)\`
            }

            ticking = false
          })

          ticking = true
        }
      })
    }
  }

  // Smooth scroll for card bands
  const cardBands = document.querySelectorAll(
    ".hero__card-band, .showcase__carousel"
  )
  cardBands.forEach((band) => {
    let isDown = false
    let startX
    let scrollLeft

    band.addEventListener("mousedown", (e) => {
      isDown = true
      band.style.cursor = "grabbing"
      startX = e.pageX - band.offsetLeft
      scrollLeft = band.scrollLeft
    })

    band.addEventListener("mouseleave", () => {
      isDown = false
      band.style.cursor = "grab"
    })

    band.addEventListener("mouseup", () => {
      isDown = false
      band.style.cursor = "grab"
    })

    band.addEventListener("mousemove", (e) => {
      if (!isDown) return
      e.preventDefault()
      const x = e.pageX - band.offsetLeft
      const walk = (x - startX) * 2
      band.scrollLeft = scrollLeft - walk
    })
  })

  // Update availability timestamp
  const updateTimestamp = () => {
    const timeElement = document.querySelector(".availability__timeline-time")
    if (timeElement) {
      const now = new Date()
      const timeString = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
      timeElement.textContent = \`Updated at \${timeString}\`
    }
  }

  updateTimestamp()
  setInterval(updateTimestamp, 60000)

  // Floating CTA hide on scroll down, show on scroll up
  let lastScrollTop = 0
  const floatingCta = document.querySelector(".floating-cta")

  if (floatingCta) {
    window.addEventListener(
      "scroll",
      () => {
        const scrollTop =
          window.pageYOffset || document.documentElement.scrollTop

        if (scrollTop > lastScrollTop && scrollTop > 300) {
          floatingCta.style.transform = "translateY(150px)"
        } else {
          floatingCta.style.transform = "translateY(0)"
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop
      },
      false
    )
  }
})()
</script>`}
          ></Script>
        </div>
      </div>
      <section id="hero" className="hero1">
        <video
          src="https://videos.pexels.com/video-files/27199034/12092974_640_360_30fps.mp4"
          loop="true"
          muted="true"
          autoPlay="true"
          aria-hidden="true"
          playsInline="true"
          className="hero__video1"
        ></video>
        <div aria-hidden="true" className="hero__overlay"></div>
        <div className="hero__content">
          <div className="hero__panel1">
            <h1 className="hero-title">
              {' '}
              Welcome to Oxygen Orbis Resort — Luxury. Leisure. Lifestyle.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </h1>
            <p className="hero-subtitle">
              <span>
                {' '}
                Experience Ibadan&apos;s most refined stay: five distinct
                Classes of rooms and suites
              </span>
              <br></br>
              <span>
                {' '}
                crafted for comfort, privacy, and cinematic relaxation.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </span>
              Experience Ibadan&apos;s most refined stay: five distinct rooms
              and suites crafted for comfort, privacy, and cinematic relaxation.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <a
              href="https://examplelink.com"
              target="_blank"
              rel="noreferrer noopener"
            >
              <div
                rel="noopener noreferrer"
                target="_blank"
                aria-label="Book your stay at Oxygen Orbis Resort"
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
        </div>
        <div className="hero__intro">
          <p className="section-subtitle">
            {' '}
            Select your room below — each card reveals real‑time details, crisp
            imagery, and a direct booking link for seamless reservations.
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </p>
        </div>
        <div className="hero__card-band rooms-booking-herocard-band">
          <article
            role="group"
            aria-label="Standard Room preview"
            className="room-preview-card"
          >
            <div
              aria-hidden="true"
              className="rooms-booking-room-preview-cardimage1 room-preview-card__image"
            ></div>
            <div className="room-preview-card__content">
              <h3>Standard</h3>
              <p className="room-preview-card__price">₦30,000</p>
            </div>
          </article>
          <article
            role="group"
            aria-label="Classic Room preview"
            className="room-preview-card"
          >
            <div
              aria-hidden="true"
              className="rooms-booking-room-preview-cardimage2 room-preview-card__image"
            ></div>
            <div className="room-preview-card__content">
              <h3>Classic</h3>
              <p className="room-preview-card__price">₦35,000</p>
            </div>
          </article>
          <article
            role="group"
            aria-label="Deluxe Room preview"
            className="room-preview-card"
          >
            <div
              aria-hidden="true"
              className="rooms-booking-room-preview-cardimage3 room-preview-card__image"
            ></div>
            <div className="room-preview-card__content">
              <h3>Deluxe</h3>
              <p className="room-preview-card__price">₦44,000</p>
            </div>
          </article>
          <article
            role="group"
            aria-label="Diplomatic Room preview"
            className="room-preview-card"
          >
            <div
              aria-hidden="true"
              className="rooms-booking-room-preview-cardimage4 room-preview-card__image"
            ></div>
            <div className="room-preview-card__content">
              <h3>Diplomatic</h3>
              <p className="room-preview-card__price">₦55,000</p>
            </div>
          </article>
          <article
            role="group"
            aria-label="Executive Suite preview"
            className="room-preview-card"
          >
            <div
              aria-hidden="true"
              className="rooms-booking-room-preview-cardimage5 room-preview-card__image"
            ></div>
            <div className="room-preview-card__content">
              <h3>Executive</h3>
              <p className="room-preview-card__price">₦77,000</p>
            </div>
          </article>
        </div>
      </section>
      <section id="showcase" className="showcase">
        <div className="showcase__container">
          <div className="showcase__carousel">
            <article
              role="group"
              aria-label="Standard Room - ₦30,000 per night"
              className="showcase__card"
            >
              <div className="showcase__card-media">
                <img
                  alt="Standard Room with wooden interior and cozy ambiance"
                  src="https://images.pexels.com/photos/11038192/pexels-photo-11038192.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="showcase__card-overlay"
                ></div>
                <div className="showcase__card-info">
                  <span className="showcase__card-label">Standard Room</span>
                  <span className="showcase__card-price">₦30,000</span>
                </div>
              </div>
              <div className="showcase__card-content">
                <div className="showcase__card-header">
                  <h3 className="showcase__card-title">
                    {' '}
                    Standard Room — Cozy, refined comfort
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </h3>
                  <div className="showcase__card-badge">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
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
                    <span> limited</span>
                  </div>
                </div>
                <p className="showcase__card-description">
                  {' '}
                  Wooden interior with warm ambient lighting, 55&quot; smart TV,
                  mini-fridge, plush queen bed, complimentary breakfast,
                  complimentary WiFi, direct pool access. Perfect for restful
                  city stays.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <ul className="showcase__card-features">
                  <li>
                    <svg
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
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
                    <span>Queen Bed</span>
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
                        d="M5 12h14m-7-7v14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>55&quot; Smart TV</span>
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
                        d="M10 2v2m4-2v2m2 4a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1M6 2v2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>Breakfast</span>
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
                        d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>Pool Access</span>
                  </li>
                </ul>
                <a
                  href="https://examplelink.com"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <div
                    rel="noopener noreferrer"
                    target="_blank"
                    aria-label="Book Standard Room"
                    className="btn-primary btn"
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
              role="group"
              aria-label="Classic Room - ₦35,000 per night"
              className="showcase__card"
            >
              <div className="showcase__card-media">
                <img
                  alt="Classic Room with elevated comfort and ambient lighting"
                  src="https://images.pexels.com/photos/12277300/pexels-photo-12277300.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="showcase__card-overlay"
                ></div>
                <div className="showcase__card-info">
                  <span className="showcase__card-label">Classic Room</span>
                  <span className="showcase__card-price">₦35,000</span>
                </div>
              </div>
              <div className="showcase__card-content">
                <div className="showcase__card-header">
                  <h3 className="showcase__card-title">
                    {' '}
                    Classic Room — Elevated comfort
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </h3>
                  <div className="showcase__card-badge--limited showcase__card-badge">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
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
                      Limited
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </div>
                <p className="showcase__card-description">
                  {' '}
                  Slightly larger layout with curated décor, ambient mood
                  lighting, 55&quot; smart TV, fridge, comfortable seating nook,
                  complimentary breakfast, WiFi, pool access. Ideal for extended
                  relaxation.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <ul className="showcase__card-features">
                  <li>
                    <svg
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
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
                    <span>Larger Layout</span>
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
                        d="M5 12h14m-7-7v14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>55&quot; Smart TV</span>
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
                        d="M10 2v2m4-2v2m2 4a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1M6 2v2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>Breakfast</span>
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
                        d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>Pool Access</span>
                  </li>
                </ul>
                <a
                  href="https://examplelink.com"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <div
                    rel="noopener noreferrer"
                    target="_blank"
                    aria-label="Book Classic Room"
                    className="btn-primary btn"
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
              role="group"
              aria-label="Deluxe Room - ₦44,000 per night"
              className="showcase__card"
            >
              <div className="showcase__card-media">
                <img
                  alt="Deluxe Room with scenic window retreat and elegant finishes"
                  src="https://images.pexels.com/photos/3659683/pexels-photo-3659683.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="showcase__card-overlay"
                ></div>
                <div className="showcase__card-info">
                  <span className="showcase__card-label">Deluxe Room</span>
                  <span className="showcase__card-price">₦44,000</span>
                </div>
              </div>
              <div className="showcase__card-content">
                <div className="showcase__card-header">
                  <h3 className="showcase__card-title">
                    {' '}
                    Deluxe Room — Scenic window retreat
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </h3>
                  <div className="showcase__card-badge--limited showcase__card-badge">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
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
                    <span> limited</span>
                  </div>
                </div>
                <p className="showcase__card-description">
                  {' '}
                  Window bed with serene resort views, elegant wooden finishes,
                  55&quot; smart TV, fridge, breakfast included, high-speed
                  WiFi, full pool privileges. Designed for tranquil mornings and
                  cinematic evenings.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <ul className="showcase__card-features">
                  <li>
                    <svg
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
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
                    <span>Window Views</span>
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
                        d="M5 12h14m-7-7v14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>55&quot; Smart TV</span>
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
                        d="M10 2v2m4-2v2m2 4a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1M6 2v2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>Breakfast</span>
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
                        d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>Pool Access</span>
                  </li>
                </ul>
                <a
                  href="https://examplelink.com"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <div
                    rel="noopener noreferrer"
                    target="_blank"
                    aria-label="Book Deluxe Room"
                    className="btn-primary btn"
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
              role="group"
              aria-label="Diplomatic Room - ₦55,000 per night"
              className="showcase__card"
            >
              <div className="showcase__card-media">
                <img
                  alt="Diplomatic Room with executive elegance and refined decor"
                  src="https://images.pexels.com/photos/14547145/pexels-photo-14547145.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="showcase__card-overlay"
                ></div>
                <div className="showcase__card-info">
                  <span className="showcase__card-label">Diplomatic Room</span>
                  <span className="showcase__card-price">₦55,000</span>
                </div>
              </div>
              <div className="showcase__card-content">
                <div className="showcase__card-header">
                  <h3 className="showcase__card-title">
                    {' '}
                    Diplomatic Room — Executive elegance
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </h3>
                  <div className="showcase__card-badge showcase__card-badge--request">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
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
                      By Request
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </div>
                <p className="showcase__card-description">
                  {' '}
                  Thoughtful luxury with refined décor, expansive window views,
                  premium bedding, 55&quot; smart TV, fridge, complimentary
                  breakfast, fast WiFi, exclusive pool access. For guests who
                  expect distinction.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <ul className="showcase__card-features">
                  <li>
                    <svg
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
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
                    <span>Premium Bedding</span>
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
                        d="M5 12h14m-7-7v14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>55&quot; Smart TV</span>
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
                        d="M10 2v2m4-2v2m2 4a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1M6 2v2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>Breakfast</span>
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
                        d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>Pool Access</span>
                  </li>
                </ul>
                <a
                  href="https://examplelink.com"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <div
                    rel="noopener noreferrer"
                    target="_blank"
                    aria-label="Book Diplomatic Room"
                    className="btn-primary btn"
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
              role="group"
              aria-label="Executive Suite - ₦77,000 per night"
              className="showcase__card"
            >
              <div className="showcase__card-media">
                <img
                  alt="Executive Suite with signature suite experience and spacious living areas"
                  src="https://images.pexels.com/photos/18801079/pexels-photo-18801079.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="showcase__card-overlay"
                ></div>
                <div className="showcase__card-info">
                  <span className="showcase__card-label">Executive Suite</span>
                  <span className="showcase__card-price">₦77,000</span>
                </div>
              </div>
              <div className="showcase__card-content">
                <div className="showcase__card-header">
                  <h3 className="showcase__card-title">
                    {' '}
                    Executive Suite — Signature suite experience
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </h3>
                  <div className="showcase__card-badge showcase__card-badge--request">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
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
                      Confirmation Required
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </div>
                <p className="showcase__card-description">
                  {' '}
                  Generous living and bedroom areas, two flat-screen TVs,
                  bespoke wooden finishes, spacious seating, mini-bar fridge,
                  complimentary breakfast, high-speed WiFi, full pool access.
                  The ultimate in privacy and couture comfort.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <ul className="showcase__card-features">
                  <li>
                    <svg
                      width="20"
                      xmlns="http://www.w3.org/2000/svg"
                      height="20"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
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
                    <span>2 Living Areas</span>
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
                        d="M5 12h14m-7-7v14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>2 Flat-Screen TVs</span>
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
                        d="M10 2v2m4-2v2m2 4a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1M6 2v2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>Breakfast</span>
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
                        d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span>Full Pool Access</span>
                  </li>
                </ul>
                <a
                  href="https://examplelink.com"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <div
                    rel="noopener noreferrer"
                    target="_blank"
                    aria-label="Book Executive Suite"
                    className="btn-primary btn"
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
          </div>
        </div>
      </section>
      <section id="inclusions" className="inclusions">
        <div className="inclusions__container">
          <div className="inclusions__header">
            <h2 className="section-title">Guest Inclusions &amp; Booking</h2>
            <p className="section-subtitle">
              {' '}
              Every stay at Oxygen Orbis Resort is enriched with complimentary
              amenities and personalized service
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
          <div className="inclusions__grid">
            <article className="inclusions__card--feature inclusions__card">
              <div className="rooms-booking-inclusionscard-image inclusions__card-image">
                <div
                  aria-hidden="true"
                  className="inclusions__card-overlay"
                ></div>
              </div>
              <div className="inclusions__card-content">
                <div aria-hidden="true" className="inclusions__card-icon">
                  <svg
                    width="32"
                    xmlns="http://www.w3.org/2000/svg"
                    height="32"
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
                <h3 className="inclusions__card-title">
                  {' '}
                  Welcome Amenity &amp; Daily Services
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="inclusions__card-description">
                  {' '}
                  All stays include a curated welcome amenity, daily
                  complimentary breakfast, high-speed WiFi, and full access to
                  the resort pool and outdoor leisure areas.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
            </article>
            <article className="inclusions__card">
              <div aria-hidden="true" className="inclusions__card-icon">
                <svg
                  width="28"
                  xmlns="http://www.w3.org/2000/svg"
                  height="28"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M10 2v2m4-2v2m2 4a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1M6 2v2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <h3 className="inclusions__card-title">
                Complimentary Breakfast
              </h3>
              <p className="inclusions__card-description">
                {' '}
                Start each day with a carefully prepared breakfast featuring
                local and international flavors, served fresh daily.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </article>
            <article className="inclusions__card">
              <div aria-hidden="true" className="inclusions__card-icon">
                <svg
                  width="28"
                  xmlns="http://www.w3.org/2000/svg"
                  height="28"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M12 20h.01M2 8.82a15 15 0 0 1 20 0M5 12.859a10 10 0 0 1 14 0m-10.5 3.57a5 5 0 0 1 7 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </div>
              <h3 className="inclusions__card-title">High-Speed WiFi</h3>
              <p className="inclusions__card-description">
                {' '}
                Stay connected with complimentary high-speed internet throughout
                the resort, perfect for business and leisure.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </article>
            <article className="inclusions__card">
              <div aria-hidden="true" className="inclusions__card-icon">
                <svg
                  width="28"
                  xmlns="http://www.w3.org/2000/svg"
                  height="28"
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
              <h3 className="inclusions__card-title">Exclusive Pool Access</h3>
              <p className="inclusions__card-description">
                {' '}
                Enjoy unlimited access to our pristine resort pool and outdoor
                lounge areas throughout your stay.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </article>
            <article className="inclusions__card">
              <div aria-hidden="true" className="inclusions__card-icon">
                <svg
                  width="28"
                  xmlns="http://www.w3.org/2000/svg"
                  height="28"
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
              </div>
              <h3 className="inclusions__card-title">Flexible Booking</h3>
              <p className="inclusions__card-description">
                <span>
                  {' '}
                  Secure online booking with our external partner. Select your
                  room,
                </span>
                <br></br>
                <span> choose dates, and confirm instantly.</span>
                Secure online booking with our external partner. Select your
                room, choose dates, and confirm instantly at
                https://examplelink.com
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </article>
          </div>
          <div className="inclusions__cta">
            <div className="inclusions__cta-content">
              <h3 className="inclusions__cta-title">
                {' '}
                Need Assistance with Your Booking?
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </h3>
              <p className="inclusions__cta-description">
                {' '}
                Our reservations team is available to arrange special requests,
                transfers, or bespoke experiences tailored to your needs.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <div className="inclusions__cta-actions">
                <a href="tel:+2348060648413">
                  <div
                    aria-label="Call Oxygen Orbis Resort reservations"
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
                      Call / WhatsApp
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </a>
                <a href="mailto:bookings.oxygenorbis@gmail.com?subject=">
                  <div
                    aria-label="Email Oxygen Orbis Resort reservations"
                    className="btn-outline btn"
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
                        <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                        <rect x="2" y="4" rx="2" width="20" height="16"></rect>
                      </g>
                    </svg>
                    <span>
                      {' '}
                      Email Us
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </a>
              </div>
              <p className="inclusions__cta-contact">
                {' '}
                +234 806 064 8413 • bookings.oxygenorbis@gmail.com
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
      <section id="pricing" className="pricing">
        <div className="pricing__container">
          <div className="pricing__featured">
            <div className="pricing__featured-card">
              <div className="rooms-booking-pricingfeatured-image pricing__featured-image">
                <div
                  aria-hidden="true"
                  className="pricing__featured-overlay"
                ></div>
              </div>
              <div className="pricing__featured-info">
                <h2 className="section-title">
                  Room Pricing &amp; Availability
                </h2>
                <p className="section-content">
                  {' '}
                  Choose from five meticulously designed accommodations, each
                  offering distinct ambiance and premium inclusions. Rates shown
                  are per night and include breakfast, WiFi, and full pool
                  access.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="pricing__featured-note">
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
                      <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4"></path>
                      <circle r="2" cx="4" cy="20"></circle>
                    </g>
                  </svg>
                  <span>
                    {' '}
                    All rates are subject to availability and may vary by season
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="pricing__grid">
            <article
              role="region"
              aria-labelledby="standard-room-pricing"
              className="pricing__card"
            >
              <div className="pricing__card-header">
                <h3 id="standard-room-pricing" className="pricing__card-title">
                  {' '}
                  Standard Room
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <span
                  role="status"
                  aria-label="Available"
                  className="pricing__card-status--available pricing__card-status"
                >
                  {' '}
                  Available
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </div>
              <div className="pricing__card-price">
                <span>₦30,000</span>
              </div>
              <p className="pricing__card-rate">per night</p>
              <ul className="pricing__card-features">
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Cozy wooden interior
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    55&quot; Smart TV
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Mini-fridge
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Complimentary breakfast
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Pool access
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
              </ul>
              <a
                href="https://examplelink.com"
                target="_blank"
                rel="noreferrer noopener"
              >
                <div
                  rel="noopener noreferrer"
                  target="_blank"
                  aria-label="Book Standard Room"
                  className="btn-primary btn"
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
            </article>
            <article
              role="region"
              aria-labelledby="classic-room-pricing"
              className="pricing__card"
            >
              <div className="pricing__card-header">
                <h3 id="classic-room-pricing" className="pricing__card-title">
                  {' '}
                  Classic Room
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <span
                  role="status"
                  aria-label="Limited availability"
                  className="pricing__card-status--limited pricing__card-status"
                >
                  {' '}
                  Limited
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </div>
              <div className="pricing__card-price">
                <span>₦35,000</span>
              </div>
              <p className="pricing__card-rate">per night</p>
              <ul className="pricing__card-features">
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Larger layout
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Ambient lighting
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    55&quot; Smart TV &amp; fridge
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Complimentary breakfast
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Pool access
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
              </ul>
              <a
                href="https://examplelink.com"
                target="_blank"
                rel="noreferrer noopener"
              >
                <div
                  rel="noopener noreferrer"
                  target="_blank"
                  aria-label="Book Classic Room"
                  className="btn-primary btn"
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
            </article>
            <article
              role="region"
              aria-labelledby="deluxe-room-pricing"
              className="pricing__card"
            >
              <div className="pricing__card-header">
                <h3 id="deluxe-room-pricing" className="pricing__card-title">
                  {' '}
                  Deluxe Room
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <span
                  role="status"
                  aria-label="Few rooms left"
                  className="pricing__card-status--limited pricing__card-status"
                >
                  {' '}
                  Few Left
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </div>
              <div className="pricing__card-price">
                <span>₦44,000</span>
              </div>
              <p className="pricing__card-rate">per night</p>
              <ul className="pricing__card-features">
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Scenic window bed view
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Elegant wooden finish
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    55&quot; Smart TV &amp; fridge
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Complimentary breakfast
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Pool access
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
              </ul>
              <a
                href="https://examplelink.com"
                target="_blank"
                rel="noreferrer noopener"
              >
                <div
                  rel="noopener noreferrer"
                  target="_blank"
                  aria-label="Book Deluxe Room"
                  className="btn-primary btn"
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
            </article>
            <article
              role="region"
              aria-labelledby="diplomatic-room-pricing"
              className="pricing__card pricing__card--highlight"
            >
              <div aria-hidden="true" className="pricing__card-ribbon">
                <span>Popular</span>
              </div>
              <div className="pricing__card-header">
                <h3
                  id="diplomatic-room-pricing"
                  className="pricing__card-title"
                >
                  {' '}
                  Diplomatic Room
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <span
                  role="status"
                  aria-label="Available by request"
                  className="pricing__card-status--request pricing__card-status"
                >
                  {' '}
                  By Request
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </div>
              <div className="pricing__card-price">
                <span>₦55,000</span>
              </div>
              <p className="pricing__card-rate">per night</p>
              <ul className="pricing__card-features">
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Refined décor
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Premium comfort &amp; window views
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    55&quot; Smart TV &amp; fridge
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Complimentary breakfast
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Pool access
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
              </ul>
              <a
                href="https://examplelink.com"
                target="_blank"
                rel="noreferrer noopener"
              >
                <div
                  rel="noopener noreferrer"
                  target="_blank"
                  aria-label="Book Diplomatic Room"
                  className="btn-primary btn"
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
            </article>
            <article
              role="region"
              aria-labelledby="executive-suite-pricing"
              className="pricing__card pricing__card--premium"
            >
              <div
                aria-hidden="true"
                className="pricing__card-ribbon--premium pricing__card-ribbon"
              >
                <span>
                  {' '}
                  Premium
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </div>
              <div className="pricing__card-header">
                <h3
                  id="executive-suite-pricing"
                  className="pricing__card-title"
                >
                  {' '}
                  Executive Suite
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <span
                  role="status"
                  aria-label="Subject to confirmation"
                  className="pricing__card-status--request pricing__card-status"
                >
                  {' '}
                  Confirmation Required
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </div>
              <div className="pricing__card-price">
                <span>₦77,000</span>
              </div>
              <p className="pricing__card-rate">per night</p>
              <ul className="pricing__card-features">
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Expansive living + bedroom
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    2 flat-screen TVs
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Panoramic views &amp; wood finishes
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Complimentary breakfast
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Full pool access
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
              </ul>
              <a
                href="https://examplelink.com"
                target="_blank"
                rel="noreferrer noopener"
              >
                <div
                  rel="noopener noreferrer"
                  target="_blank"
                  aria-label="Book Executive Suite"
                  className="btn-primary btn"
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
            </article>
            <article
              role="region"
              aria-labelledby="group-booking"
              className="pricing__card"
            >
              <div className="pricing__card-header">
                <h3 id="group-booking" className="pricing__card-title">
                  Group Bookings
                </h3>
                <span
                  role="status"
                  aria-label="Contact for pricing"
                  className="pricing__card-status--contact pricing__card-status"
                >
                  {' '}
                  Contact Us
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </div>
              <div className="pricing__card-price">
                <span>Custom</span>
              </div>
              <p className="pricing__card-rate">pricing available</p>
              <ul className="pricing__card-features">
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Multiple rooms
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Special rates
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Dedicated coordinator
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Flexible cancellation
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
                <li>
                  <svg
                    width="18"
                    xmlns="http://www.w3.org/2000/svg"
                    height="18"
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
                    Priority availability
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </li>
              </ul>
              <a href="mailto:bookings.oxygenorbis@gmail.com?subject=">
                <div
                  aria-label="Contact for group booking"
                  className="btn-outline btn"
                >
                  <span>
                    {' '}
                    Contact Us
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
              </a>
            </article>
          </div>
        </div>
      </section>
      <section id="availability" className="availability">
        <div className="availability__container">
          <div className="availability__primary">
            <h2 className="section-title">
              Real-Time Availability &amp; Booking
            </h2>
            <p className="section-subtitle">
              {' '}
              Live updates ensure you always see current availability. Green
              indicates available, amber shows limited, and red means sold out.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <div
              role="status"
              aria-live="polite"
              className="availability__timeline"
            >
              <div className="availability__timeline-header">
                <h3 className="availability__timeline-title">
                  Current Room Status
                </h3>
                <span className="availability__timeline-time">
                  Updated just now
                </span>
              </div>
              <div className="availability__timeline-grid">
                <div className="availability__timeline-item">
                  <div
                    aria-hidden="true"
                    className="availability__timeline-dot availability__timeline-dot--available"
                  ></div>
                  <span className="availability__timeline-label">
                    Standard Room
                  </span>
                  <span className="availability__timeline-status">
                    Unavailable
                  </span>
                </div>
                <div className="availability__timeline-item">
                  <div
                    aria-hidden="true"
                    className="availability__timeline-dot availability__timeline-dot--limited"
                  ></div>
                  <span className="availability__timeline-label">
                    Classic Room
                  </span>
                  <span className="availability__timeline-status">
                    Unavailable
                  </span>
                </div>
                <div className="availability__timeline-item">
                  <div
                    aria-hidden="true"
                    className="availability__timeline-dot availability__timeline-dot--limited"
                  ></div>
                  <span className="availability__timeline-label">
                    Deluxe Room
                  </span>
                  <span className="availability__timeline-status">
                    Few Left
                  </span>
                </div>
                <div className="availability__timeline-item">
                  <div
                    aria-hidden="true"
                    className="availability__timeline-dot availability__timeline-dot--request"
                  ></div>
                  <span className="availability__timeline-label">
                    Diplomatic Room
                  </span>
                  <span className="availability__timeline-status">
                    By Request
                  </span>
                </div>
                <div className="availability__timeline-item">
                  <div
                    aria-hidden="true"
                    className="availability__timeline-dot availability__timeline-dot--request"
                  ></div>
                  <span className="availability__timeline-label">
                    Executive Suite
                  </span>
                  <span className="availability__timeline-status">
                    {' '}
                    Confirmation Required
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
              </div>
            </div>
            <div className="availability__info-cards">
              <article className="availability__info-card rooms-booking-availabilityinfo-card1">
                <div aria-hidden="true" className="availability__info-icon">
                  <svg
                    width="28"
                    xmlns="http://www.w3.org/2000/svg"
                    height="28"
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
                </div>
                <h3 className="availability__info-title">
                  Flexible Dates, Best Rates
                </h3>
                <p className="availability__info-description">
                  {' '}
                  Not seeing your room? Try adjusting dates — our calendar
                  dynamically recalculates rates and openings to find the best
                  available options for your stay.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
              <article className="availability__info-card">
                <div aria-hidden="true" className="availability__info-icon">
                  <svg
                    width="28"
                    xmlns="http://www.w3.org/2000/svg"
                    height="28"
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
                </div>
                <h3 className="availability__info-title">
                  Group &amp; Extended Stays
                </h3>
                <p className="availability__info-description">
                  {' '}
                  Planning a longer visit or group booking? Contact our
                  reservations team for bespoke packages, room block pricing,
                  and priority availability.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
              <article className="availability__info-card rooms-booking-availabilityinfo-card3">
                <div aria-hidden="true" className="availability__info-icon">
                  <svg
                    width="28"
                    xmlns="http://www.w3.org/2000/svg"
                    height="28"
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
                </div>
                <h3 className="availability__info-title">
                  Guarantee &amp; Cancellation
                </h3>
                <p className="availability__info-description">
                  {' '}
                  Transparent policies protect your reservation. Rates shown
                  include complimentary breakfast, WiFi, and pool access.
                  Cancellation terms appear at checkout — flexible options
                  available.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </article>
            </div>
          </div>
          <aside className="availability__cta">
            <div className="availability__cta-card">
              <h3 className="availability__cta-title">Reserve Your Stay</h3>
              <p className="availability__cta-description">
                {' '}
                Book now to secure your preferred room. Click any Book Now
                button to open the external booking flow and complete your
                reservation.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <a
                href="https://examplelink.com"
                target="_blank"
                rel="noreferrer noopener"
              >
                <div
                  rel="noopener noreferrer"
                  target="_blank"
                  aria-label="Book your stay at Oxygen Orbis Resort"
                  className="btn-primary btn-lg btn"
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
                      <path d="M8 2v4m8-4v4"></path>
                      <rect x="3" y="4" rx="2" width="18" height="18"></rect>
                      <path d="M3 10h18"></path>
                    </g>
                  </svg>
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
            <div className="availability__cta-card availability__cta-card--secondary">
              <h4 className="availability__cta-subtitle">Need Assistance?</h4>
              <p className="availability__cta-text">
                {' '}
                Speak with our reservations team for immediate support and
                tailored availability checks.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <div className="availability__cta-actions">
                <a href="tel:+2348060648413">
                  <div
                    aria-label="Call reservations"
                    className="btn-sm btn-outline btn"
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
                      Call / WhatsApp
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </a>
                <a href="mailto:bookings.oxygenorbis@gmail.com?subject=">
                  <div
                    aria-label="Email reservations"
                    className="btn-sm btn-outline btn"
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
                      Email
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </a>
              </div>
              <p className="availability__cta-contact">+234 806 064 8413</p>
            </div>
            <div className="availability__cta-card availability__cta-card--info">
              <h4 className="availability__cta-subtitle">Fast Confirmation</h4>
              <p className="availability__cta-text">
                {' '}
                Secure payment options and instant booking confirmation. All
                major credit cards accepted.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
          </aside>
        </div>
      </section>
      <a
        href="https://examplelink.com"
        target="_blank"
        rel="noreferrer noopener"
      >
        <div
          rel="noopener noreferrer"
          target="_blank"
          aria-label="Book your stay - Floating action button"
          className="floating-cta"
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
          <span>Book Your Stay</span>
        </div>
      </a>
      <Footer></Footer>
    </div>
  )
}

export default RoomsBooking
