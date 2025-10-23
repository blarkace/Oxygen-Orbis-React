import React from 'react'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import Footer from '../components/footer'
import './menu.css'

const Menu = (props) => {
  return (
    <div className="menu-container10">
      <Helmet>
        <title>Menu - Oxygen Orbis</title>
        <meta property="og:title" content="Menu - Oxygen Orbis" />
      </Helmet>
      <Navigation></Navigation>
      <div className="menu-container11">
        <div className="menu-container12">
          <Script
            html={`<style>
        @keyframes fadeInUp {from {opacity: 0;
transform: translateY(20px);}
to {opacity: 1;
transform: translateY(0);}}@keyframes slideInRight {from {opacity: 0;
transform: translateX(30px);}
to {opacity: 1;
transform: translateX(0);}}
        </style> `}
          ></Script>
        </div>
      </div>
      <div className="menu-container13">
        <div className="menu-container14">
          <Script
            html={`<style>
@media (prefers-reduced-motion: reduce) {
*, *::before, *::after {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="menu-container15">
        <div className="menu-container16">
          <Script
            html={`<script defer data-name="menu-page">
(function(){
  // Gallery tiles intersection observer for fade-in
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const tileObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("tile--visible")
        }, index * 100)
        tileObserver.unobserve(entry.target)
      }
    })
  }, observerOptions)

  const tiles = document.querySelectorAll(".tile")
  tiles.forEach((tile) => tileObserver.observe(tile))

  // Reservation form handling
  const reservationForm = document.querySelector(".reservation-form")
  if (reservationForm) {
    reservationForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const formStatus = document.querySelector(".form-status")
      const formData = new FormData(reservationForm)

      formStatus.textContent = "Processing your reservation..."
      formStatus.style.color = "var(--color-on-surface-secondary)"

      setTimeout(() => {
        formStatus.textContent =
          "Reservation confirmed! Check your email for details."
        formStatus.style.color = "var(--color-accent)"
        reservationForm.reset()

        setTimeout(() => {
          formStatus.textContent = ""
        }, 5000)
      }, 1500)
    })
  }

  // Parallax effect for culinary masonry
  const culinaryMasonry = document.querySelector(".culinary-masonry")
  if (culinaryMasonry) {
    let ticking = false

    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.pageYOffset
          const masonryTop =
            culinaryMasonry.getBoundingClientRect().top + scrolled
          const masonryHeight = culinaryMasonry.offsetHeight

          if (
            scrolled > masonryTop - window.innerHeight &&
            scrolled < masonryTop + masonryHeight
          ) {
            const offset = (scrolled - (masonryTop - window.innerHeight)) * 0.05
            culinaryMasonry.style.transform = \`translateY(\${offset}px)\`
          }

          ticking = false
        })

        ticking = true
      }
    })
  }

  // Smooth scroll for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]')
  anchorLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href")
      if (href === "#") return

      const targetId = href.substring(1)
      const target = document.getElementById(targetId)

      if (target) {
        e.preventDefault()
        const offsetTop = target.offsetTop - 80
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        })
      }
    })
  })

  // Accessible keyboard navigation for gallery tiles
  tiles.forEach((tile, index) => {
    tile.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        tile.click()
      }

      if (e.key === "ArrowRight") {
        e.preventDefault()
        const nextTile = tiles[index + 1]
        if (nextTile) nextTile.focus()
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault()
        const prevTile = tiles[index - 1]
        if (prevTile) prevTile.focus()
      }
    })
  })

  // Hero video performance optimization
  const heroVideo = document.querySelector(".hero__video")
  if (heroVideo) {
    const heroObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            heroVideo.play()
          } else {
            heroVideo.pause()
          }
        })
      },
      { threshold: 0.25 }
    )

    heroObserver.observe(heroVideo)
  }

  // Experience video performance optimization
  const experienceVideo = document.querySelector(".experience-video")
  if (experienceVideo) {
    const experienceObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            experienceVideo.play()
          } else {
            experienceVideo.pause()
          }
        })
      },
      { threshold: 0.25 }
    )

    experienceObserver.observe(experienceVideo)
  }
})()
</script>`}
          ></Script>
        </div>
      </div>
      <section id="hero-section" aria-labelledby="hero-title" className="hero2">
        <div
          role="img"
          aria-label="Luxury dining ambience at Oxygen Orbis Resort"
          className="hero__media1"
        >
          <video
            src="https://videos.pexels.com/video-files/34355149/14554538_360_640_60fps.mp4"
            loop="true"
            muted="true"
            poster="https://images.pexels.com/videos/34355149/pictures/preview-0.jpg"
            autoPlay="true"
            playsInline="true"
            className="hero__video2"
          ></video>
          <div className="hero__overlay1"></div>
        </div>
        <div className="hero__content1">
          <h1 id="hero-title" className="hero__title">
            {' '}
            Macfoster Fine Dining &amp; Castle Rock Lounge
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </h1>
          <p className="hero__teaser">Taste the Exceptional</p>
          <p className="hero__body">
            {' '}
            An immersive culinary experience showcasing candlelit tables, artful
            plating, and the Club&apos;s late-night glow. Savor an invitation to
            explore our menus and discover signature flavours crafted by
            Michelin-calibre-inspired chefs.
            <span
              dangerouslySetInnerHTML={{
                __html: ' ',
              }}
            />
          </p>
          <div className="hero__cta-group">
            <a href="#menus">
              <div aria-label="View our menus" className="btn-primary btn">
                <span>
                  {' '}
                  View Menus
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </div>
            </a>
            <a href="#reserve">
              <div aria-label="Reserve a table" className="btn-secondary btn">
                <span>
                  {' '}
                  Reserve a Table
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
        <div className="hero__stack">
          <div className="hero__card">
            <img
              alt="Luxury seafood dining with candlelit oyster spread"
              src="https://images.pexels.com/photos/3217155/pexels-photo-3217155.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
          </div>
          <div className="hero__card">
            <img
              alt="Gourmet meal with white wine by window"
              src="https://images.pexels.com/photos/2566037/pexels-photo-2566037.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
          </div>
          <div className="hero__card">
            <img
              alt="Stylish cocktail with lemon zest garnish"
              src="https://images.pexels.com/photos/4667110/pexels-photo-4667110.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
          </div>
        </div>
      </section>
      <section
        id="menus"
        role="region"
        aria-labelledby="menus-title"
        className="menus-section"
      >
        <div className="menus-container">
          <div className="menus-hero">
            <img
              alt="Sophisticated restaurant table setting with wine glasses"
              src="https://images.pexels.com/photos/17057012/pexels-photo-17057012.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
            <div className="menus-hero__scrim"></div>
          </div>
          <div className="menus-content">
            <h2 id="menus-title" className="section-title">
              Menus &amp; Downloads
            </h2>
            <p className="section-content">
              {' '}
              Download the curated menus for an unforgettable dining experience
              at Oxygen Orbis Resort. Each menu is crafted by our executive chef
              to showcase fresh, locally sourced ingredients and contemporary
              techniques.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <article className="download-card">
              <div className="download-card__icon">
                <svg
                  width="32"
                  xmlns="http://www.w3.org/2000/svg"
                  height="32"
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
              </div>
              <div className="download-card__content">
                <h3 className="download-card__title">
                  Macfoster Fine Dining Menu
                </h3>
                <p className="download-card__description">
                  {' '}
                  Elegant tasting menus, seasonal mains, and premium wine
                  pairings
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="download-card__meta">
                  <span>PDF Document</span>
                  <span>•</span>
                  <span>2.4 MB</span>
                </div>
              </div>
              <a href="#">
                <div
                  aria-label="Download Macfoster Fine Dining Menu PDF"
                  className="btn-primary btn"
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
                      <path d="M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <path d="m7 10l5 5l5-5"></path>
                    </g>
                  </svg>
                  <span>Download</span>
                </div>
              </a>
            </article>
            <article className="download-card">
              <div className="download-card__icon">
                <svg
                  width="32"
                  xmlns="http://www.w3.org/2000/svg"
                  height="32"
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
              <div className="download-card__content">
                <h3 className="download-card__title">
                  Castle Rock Lounge Menu
                </h3>
                <p className="download-card__description">
                  {' '}
                  Signature cocktails, small plates, and late-night lounge
                  favorites
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="download-card__meta">
                  <span>PDF Document</span>
                  <span>•</span>
                  <span>1.8 MB</span>
                </div>
              </div>
              <a href="#">
                <div
                  aria-label="Download Castle Rock Lounge Menu PDF"
                  className="btn-primary btn"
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
                      <path d="M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <path d="m7 10l5 5l5-5"></path>
                    </g>
                  </svg>
                  <span>Download</span>
                </div>
              </a>
            </article>
          </div>
          <aside className="menus-rail">
            <h3>Quick Access</h3>
            <ul className="quick-links">
              <li>
                <a href="#hero-section">
                  <div>
                    <span>View Overview</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="#reserve">
                  <div>
                    <span>Book a Table</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="#experience">
                  <div>
                    <span>Experience Notes</span>
                  </div>
                </a>
              </li>
            </ul>
            <div className="menu-tip">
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
                  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4"></path>
                  <circle r="2" cx="4" cy="20"></circle>
                </g>
              </svg>
              <p>
                For private dining or bespoke tasting menus, contact us
                directly.
              </p>
            </div>
          </aside>
        </div>
      </section>
      <section
        role="region"
        aria-label="Signature Dishes and Drinks"
        className="signature-section"
      >
        <div className="signature-container">
          <header className="signature-header">
            <h2 className="section-title">Signature Dishes &amp; Drinks</h2>
            <p className="section-subtitle">
              Crafted Moments — Each Plate a Statement
            </p>
          </header>
          <div className="signature-grid1">
            <article
              role="group"
              aria-labelledby="chef-tasting-title"
              className="signature-card--hero signature-card1"
            >
              <div className="signature-card__media">
                <img
                  alt="Elegant gourmet dishes at banquet with vibrant lighting"
                  src="https://images.pexels.com/photos/16936002/pexels-photo-16936002.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
                <div className="signature-card__scrim"></div>
              </div>
              <div className="signature-card__content">
                <span className="signature-card__tag">Chef&apos;s Special</span>
                <h3 id="chef-tasting-title" className="signature-card__title">
                  {' '}
                  Five Courses of Discovery
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="signature-card__description">
                  {' '}
                  A rotating tasting selection that pairs seasonal produce with
                  bold techniques. Expect lacquered yams with spiced espuma,
                  seared scallop with herb oil, and a decadent dark-chocolate
                  terrine glazed with orange oil.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="signature-card__pairing">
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
                  <span>Pair with sparkling wine</span>
                </div>
              </div>
            </article>
            <article
              role="group"
              aria-labelledby="short-rib-title"
              className="signature-card1"
            >
              <div className="signature-card__media">
                <img
                  alt="Elegant indoor dining table set with luxurious meal"
                  src="https://images.pexels.com/photos/744484/pexels-photo-744484.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
              </div>
              <div className="signature-card__content">
                <span className="signature-card__tag">Macfoster Signature</span>
                <h3 id="short-rib-title" className="signature-card__title">
                  {' '}
                  Slow-Braised Short Rib
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="signature-card__description">
                  {' '}
                  Finished with smoked bone jus and seasonal root vegetables. A
                  statement of precision and provenance.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="signature-card__pairing">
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
                  <span>Aged Cabernet Sauvignon</span>
                </div>
              </div>
            </article>
            <article
              role="group"
              aria-labelledby="seabass-title"
              className="signature-card1"
            >
              <div className="signature-card__media">
                <img
                  alt="Luxury fine dining plated seafood"
                  src="https://images.pexels.com/photos/34321370/pexels-photo-34321370.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
              </div>
              <div className="signature-card__content">
                <span className="signature-card__tag">Seafood Excellence</span>
                <h3 id="seabass-title" className="signature-card__title">
                  {' '}
                  Citrus-Lacquered Seabass
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="signature-card__description">
                  {' '}
                  Beurre blanc sauce, microgreens, and delicate edible
                  florals—thoughtfully plated for sight and palate.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="signature-card__pairing">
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
                  <span>South African Chenin Blanc</span>
                </div>
              </div>
            </article>
            <article
              role="group"
              aria-labelledby="cocktail-title"
              className="signature-card1"
            >
              <div className="signature-card__media">
                <img
                  alt="Striking cocktail with dramatic lighting at bar"
                  src="https://images.pexels.com/photos/34076018/pexels-photo-34076018.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
              </div>
              <div className="signature-card__content">
                <span className="signature-card__tag">Castle Rock Atelier</span>
                <h3 id="cocktail-title" className="signature-card__title">
                  {' '}
                  O2 Negroni &amp; Ibadan Sunset
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="signature-card__description">
                  {' '}
                  Signature cocktails marry local botanicals with global
                  technique. Barrel-aged Old Fashioned finished with aromatic
                  smoke veil.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="signature-card__pairing">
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
                  <span>Paired with charcoal-grilled prawns</span>
                </div>
              </div>
            </article>
            <article
              role="group"
              aria-labelledby="dessert-title"
              className="signature-card1"
            >
              <div className="signature-card__media">
                <img
                  alt="Beautifully lit whiskey cocktail in crystal glass"
                  src="https://images.pexels.com/photos/16806420/pexels-photo-16806420.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
              </div>
              <div className="signature-card__content">
                <span className="signature-card__tag">Quiet Indulgence</span>
                <h3 id="dessert-title" className="signature-card__title">
                  {' '}
                  Pistachio Dacquoise
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="signature-card__description">
                  {' '}
                  Rosewater cream, vanilla panna cotta with passionfruit gel,
                  and aged mango sorbet with candied ginger.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="signature-card__pairing">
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
                  <span>Dessert wine or single-malt whisky</span>
                </div>
              </div>
            </article>
            <article
              role="group"
              aria-labelledby="lounge-title"
              className="signature-card1"
            >
              <div className="signature-card__media">
                <img
                  alt="Selection of vibrant cocktails on wooden tray"
                  src="https://images.pexels.com/photos/18483205/pexels-photo-18483205.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                />
              </div>
              <div className="signature-card__content">
                <span className="signature-card__tag">Lounge Favorites</span>
                <h3 id="lounge-title" className="signature-card__title">
                  {' '}
                  Elevated Nightlife Bites
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </h3>
                <p className="signature-card__description">
                  {' '}
                  Shareable, sophisticated bar plates—lamb kofta with minted
                  yogurt, smoked aubergine croquettes with pomegranate molasses.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
                <div className="signature-card__pairing">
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
                  <span>Craft cocktails or bottle service</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section
        id="reserve"
        role="region"
        aria-labelledby="reserve-title"
        className="reserve-section"
      >
        <div className="reserve-container">
          <div className="reserve-hero">
            <img
              alt="Elegant restaurant interior with chandeliers and greenery"
              src="https://images.pexels.com/photos/3201921/pexels-photo-3201921.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
            />
            <div className="reserve-hero__scrim"></div>
            <div className="reserve-hero__panel">
              <h2 id="reserve-title" className="section-title">
                Reserve a Table
              </h2>
              <p className="section-content">
                {' '}
                Elevate your evening with a dining experience crafted for
                discerning tastes. Reserve a private table at Macfoster Fine
                Dining or secure a lounge setting at Castle Rock.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
          </div>
          <div className="reserve-card">
            <h3>Book Your Experience</h3>
            <form
              aria-label="Table reservation form"
              className="reservation-form"
            >
              <div className="form-group">
                <label htmlFor="res-name">Full Name</label>
                <input
                  type="text"
                  id="res-name"
                  name="true"
                  required="true"
                  aria-required="true"
                />
              </div>
              <div className="form-row1">
                <div className="form-group">
                  <label htmlFor="res-email">Email</label>
                  <input
                    type="email"
                    id="res-email"
                    name="email"
                    required="true"
                    aria-required="true"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="res-phone">Phone</label>
                  <input
                    type="tel"
                    id="res-phone"
                    name="phone"
                    required="true"
                    aria-required="true"
                  />
                </div>
              </div>
              <div className="form-row1">
                <div className="form-group">
                  <label htmlFor="res-date">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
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
                    id="res-date"
                    name="date"
                    required="true"
                    aria-required="true"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="res-time">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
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
                    id="res-time"
                    name="time"
                    required="true"
                    aria-required="true"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="res-guests">
                    <svg
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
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
                    id="res-guests"
                    name="guests"
                    required="true"
                    aria-required="true"
                  >
                    <option value="true">Select</option>
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5+ Guests</option>
                  </select>
                </div>
              </div>
              <fieldset role="list" className="quick-options">
                <legend>Quick Options</legend>
                <label role="listitem" className="option-chip">
                  <input type="checkbox" name="option" value="private" />
                  <span>Private Table</span>
                </label>
                <label role="listitem" className="option-chip">
                  <input type="checkbox" name="option" value="window" />
                  <span>Window Seating</span>
                </label>
                <label
                  role="listitem"
                  className="option-chip menu-option-chip3"
                >
                  <input type="checkbox" name="option" value="bottle" />
                  <span>Bottle Service</span>
                </label>
              </fieldset>
              <div className="form-group">
                <label htmlFor="res-notes">Special Requests</label>
                <textarea
                  id="res-notes"
                  name="notes"
                  rows="3"
                  placeholder="Celebration, dietary needs, accessibility..."
                ></textarea>
              </div>
              <button
                type="submit"
                aria-label="Reserve a table"
                className="btn-primary btn-lg btn"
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
                    <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4"></path>
                    <circle r="2" cx="4" cy="20"></circle>
                  </g>
                </svg>
                <span>Reserve Now</span>
              </button>
              <div
                role="status"
                aria-live="polite"
                className="form-status"
              ></div>
            </form>
            <div className="reserve-contact">
              <p>For urgent reservations or bespoke arrangements:</p>
              <a href="tel:+2348060648413">
                <div className="contact-link1">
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
              <a href="mailto:bookings.oxygenorbis@gmail.com?subject=">
                <div className="contact-link1">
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
              <p className="reserve-note">
                {' '}
                We recommend booking 48 hours in advance.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="experience"
        role="region"
        aria-label="Ambience and Experience"
        className="experience-section"
      >
        <div className="experience-container">
          <div className="experience-visual">
            <video
              src="https://videos.pexels.com/video-files/34317031/14537825_360_640_60fps.mp4"
              loop="true"
              muted="true"
              poster="https://images.pexels.com/videos/34317031/pictures/preview-0.jpg"
              autoPlay="true"
              playsInline="true"
              className="experience-video"
            ></video>
            <div className="experience-visual__scrim"></div>
          </div>
          <div className="experience-content">
            <h2 className="section-title">Ambience &amp; Experience</h2>
            <p className="section-subtitle">
              Where Every Detail Elevates Your Evening
            </p>
            <article className="experience-note">
              <div className="experience-note__icon">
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
                    <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4"></path>
                    <circle r="2" cx="4" cy="20"></circle>
                  </g>
                </svg>
              </div>
              <div className="experience-note__content">
                <h3>Atmosphere</h3>
                <p>
                  <span>
                    {' '}
                    An intimate, dining room at Macfoster and a velvety 
                  </span>
                  <span>
                    lounge at Castle Rock—each space curated for lingering
                  </span>
                  <br></br>
                  <span>
                    {' '}
                    conversations and cinematic evenings. Expect soft
                  </span>
                  <br></br>
                  <span>
                    {' '}
                    golden lighting and carefully staged table sightlines that
                    preserve
                  </span>
                  <br></br>
                  <span>
                    {' '}
                    privacy.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                  An intimate, candle-lit dining room at Macfoster and a velvety
                  lounge at Castle Rock—each space curated for lingering
                  conversations, refined tasting, and cinematic evenings. Expect
                  soft golden lighting and carefully staged table sightlines
                  that preserve privacy.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
            </article>
            <article className="experience-note">
              <div className="experience-note__icon">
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
              </div>
              <div className="experience-note__content">
                <h3>Dress Code</h3>
                <p>
                  {' '}
                  Smart elegant—resort chic encouraged. Gentlemen are asked to
                  avoid sportswear and flip-flops after 7 PM; tailored
                  separates, cocktail attire, or tasteful evening wear create
                  the ideal mood. Family-friendly daytime dining welcomes
                  upscale casual styles.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
            </article>
            <article className="experience-note">
              <div className="experience-note__icon">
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
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"></path>
                    <circle r="4" cx="9" cy="7"></circle>
                  </g>
                </svg>
              </div>
              <div className="experience-note__content">
                <h3>Service Style</h3>
                <p>
                  {' '}
                  Discreet, anticipatory service from professionally trained
                  staff—sommeliers to recommend pairings, servers delivering
                  paced tasting sequences, and lounge hosts managing VIP seating
                  with graceful timing. Expect polished attention and a
                  personalised note for special occasions.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
            </article>
            <article className="experience-note">
              <div className="experience-note__icon">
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
              <div className="experience-note__content">
                <h3>Acoustic &amp; Ambience</h3>
                <p>
                  {' '}
                  Background soundscapes are curated to complement
                  dishes—low-tempo jazz and contemporary lounge by day, curated
                  house and DJ mixes by night. Acoustic levels are calibrated
                  for comfortable conversation while preserving the venue&apos;s
                  energetic heart.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
            </article>
            <div className="experience-cta">
              <a href="#reserve">
                <div className="btn-accent btn">
                  <span>Reserve Your Table</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer></Footer>
    </div>
  )
}

export default Menu
