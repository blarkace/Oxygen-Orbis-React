import React from 'react'
import { Link } from 'react-router-dom'

import Script from 'dangerous-html/react'
import PropTypes from 'prop-types'

import './navigation.css'

const Navigation = (props) => {
  return (
    <div id={props.navigationId} className="navigation-container1">
      <div className="navigation-container2">
        <div className="navigation-container3">
          <Script
            html={`<style>
[data-theme="light"] .navigation__theme-icon--sun {
  opacity: 1;
  transform: scale(1) rotate(0deg);
}
[data-theme="light"] .navigation__theme-icon--moon {
  opacity: 0;
  transform: scale(0.5) rotate(180deg);
}
[data-theme="dark"] .navigation__theme-icon--sun {
  opacity: 0;
  transform: scale(0.5) rotate(-180deg);
}
[data-theme="dark"] .navigation__theme-icon--moon {
  opacity: 1;
  transform: scale(1) rotate(0deg);
}
@media (prefers-reduced-motion: reduce) {
.navigation, .navigation__logo, .navigation__link, .navigation__link::before, .navigation__link::after, .navigation__theme-toggle, .navigation__mobile-toggle, .navigation__mobile-menu, .navigation__mobile-item, .navigation__mobile-link, .navigation__mobile-link::before {
  transition: none;
}
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="navigation-container4">
        <div className="navigation-container5">
          <Script
            html={`<script defer data-name="navigation">
(function(){
  // Initialize theme from localStorage or system preference
  const initTheme = () => {
    const storedTheme = localStorage.getItem("theme")
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches
    const theme = storedTheme || (prefersDark ? "dark" : "light")

    document.documentElement.setAttribute("data-theme", theme)
    applyTheme(theme)
  }

  // Apply theme by updating active CSS variables
  const applyTheme = (theme) => {
    const root = document.documentElement
    const suffix = theme === "dark" ? "-dark" : "-light"

    // Update all active color variables to point to theme-specific sources
    const colorVariables = [
      "color-primary",
      "color-secondary",
      "color-accent",
      "color-neutral",
      "color-surface",
      "color-on-surface",
      "color-on-surface-secondary",
      "color-on-primary",
      "color-surface-elevated",
      "color-on-secondary",
      "color-on-accent",
      "color-border",
      "color-outline",
      "color-overlay",
      "color-backplate",
      "color-scrim",
      "color-border-active",
      "color-outline-active",
    ]

    colorVariables.forEach((variable) => {
      const sourceVar = \`var(--\${variable}\${suffix})\`
      root.style.setProperty(\`--\${variable}\`, sourceVar)
    })
  }

  // Theme toggle functionality
  const themeToggle = document.getElementById("themeToggle")

  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme")
    const newTheme = currentTheme === "light" ? "dark" : "light"

    document.documentElement.setAttribute("data-theme", newTheme)
    localStorage.setItem("theme", newTheme)
    applyTheme(newTheme)
  })

  // Mobile menu toggle functionality
  const mobileToggle = document.getElementById("mobileToggle")
  const mobileMenu = document.getElementById("mobileMenu")
  const body = document.body

  mobileToggle.addEventListener("click", () => {
    const isExpanded = mobileToggle.getAttribute("aria-expanded") === "true"

    mobileToggle.setAttribute("aria-expanded", !isExpanded)
    mobileMenu.classList.toggle("navigation__mobile-menu--active")

    // Prevent body scroll when menu is open
    if (!isExpanded) {
      body.style.overflow = "hidden"
    } else {
      body.style.overflow = ""
    }
  })

  // Close mobile menu when clicking on a link
  const mobileLinks = document.querySelectorAll(".navigation__mobile-link")
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileToggle.setAttribute("aria-expanded", "false")
      mobileMenu.classList.remove("navigation__mobile-menu--active")
      body.style.overflow = ""
    })
  })

  // Close mobile menu when clicking outside
  mobileMenu.addEventListener("click", (e) => {
    if (e.target === mobileMenu) {
      mobileToggle.setAttribute("aria-expanded", "false")
      mobileMenu.classList.remove("navigation__mobile-menu--active")
      body.style.overflow = ""
    }
  })

  // Scroll behavior for navigation background
  const navigation = document.getElementById("navigation")
  let lastScroll = 0

  const handleScroll = () => {
    const currentScroll = window.pageYOffset

    if (currentScroll > 50) {
      navigation.classList.add("navigation--scrolled")
    } else {
      navigation.classList.remove("navigation--scrolled")
    }

    lastScroll = currentScroll
  }

  // Throttle scroll event for performance
  let scrollTimeout
  window.addEventListener("scroll", () => {
    if (!scrollTimeout) {
      scrollTimeout = setTimeout(() => {
        handleScroll()
        scrollTimeout = null
      }, 10)
    }
  })

  // Initialize theme on page load
  initTheme()

  // Handle initial scroll state
  handleScroll()

  // Listen for system theme changes
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (e) => {
      if (!localStorage.getItem("theme")) {
        const newTheme = e.matches ? "dark" : "light"
        document.documentElement.setAttribute("data-theme", newTheme)
        applyTheme(newTheme)
      }
    })
})()
</script>`}
          ></Script>
        </div>
      </div>
      <nav id="navigation" className="navigation">
        <div className="navigation__container">
          <a href="/">
            <div
              aria-label="Oxygen Orbis Resort Homepage"
              className="navigation__logo"
            >
              <span className="navigation__logo-text">Oxygen Orbis</span>
              <span className="navigation__logo-tagline">Resort</span>
            </div>
          </a>
          <ul id="navigationMenu" className="navigation__menu">
            <li className="navigation__item">
              <Link to="/rooms-booking">
                <div className="navigation-navigationlink1 navigation__link">
                  <span>Rooms &amp; Booking</span>
                </div>
              </Link>
            </li>
            <li className="navigation__item">
              <Link to="/dining-lounge">
                <div className="navigation-navigationlink2 navigation__link">
                  <span>Dining &amp; Lounge</span>
                </div>
              </Link>
            </li>
            <li className="navigation__item">
              <Link to="/menu">
                <div className="navigation-navigationlink3 navigation__link">
                  <span>Menu</span>
                </div>
              </Link>
            </li>
            <li className="navigation__item">
              <Link to="/wellness">
                <div className="navigation-navigationlink4 navigation__link">
                  <span>Wellness</span>
                </div>
              </Link>
            </li>
            <li className="navigation__item">
              <Link to="/experiences">
                <div className="navigation-navigationlink5 navigation__link">
                  <span>Experiences</span>
                </div>
              </Link>
            </li>
            <li className="navigation__item">
              <Link to="/events-nightlife">
                <div className="navigation-navigationlink6 navigation__link">
                  <span>
                    {' '}
                    Events &amp; Nightlife
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
              </Link>
            </li>
            <li className="navigation__item">
              <Link to="/contact">
                <div className="navigation-navigationlink7 navigation__link">
                  <span>Contact</span>
                </div>
              </Link>
            </li>
          </ul>
          <div className="navigation__actions">
            <button
              id="themeToggle"
              aria-label="Toggle dark mode"
              className="navigation__theme-toggle"
            >
              <span className="navigation-navigationtheme-icon1 navigation__theme-icon--moon navigation__theme-icon--sun">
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
              </span>
              <span className="navigation-navigationtheme-icon2 navigation__theme-icon--moon navigation__theme-icon--sun">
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
              </span>
            </button>
            <button
              id="mobileToggle"
              aria-label="Toggle mobile menu"
              aria-expanded="false"
              className="navigation__mobile-toggle"
            >
              <span className="navigation-navigationmobile-icon1">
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
              </span>
              <span className="navigation-navigationmobile-icon2">
                <svg
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M18 6L6 18M6 6l12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </span>
            </button>
          </div>
        </div>
        <div id="mobileMenu" className="navigation__mobile-menu">
          <ul className="navigation__mobile-list">
            <li className="navigation__mobile-item">
              <a href="/rooms-booking">
                <div className="navigation__mobile-link">
                  <span>
                    {' '}
                    Rooms &amp; Booking
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
              </a>
            </li>
            <li className="navigation__mobile-item">
              <a href="/dining-lounge">
                <div className="navigation__mobile-link">
                  <span>
                    {' '}
                    Dining &amp; Lounge
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
              </a>
            </li>
            <li className="navigation__mobile-item">
              <a href="/menu">
                <div className="navigation__mobile-link">
                  <span>Menu</span>
                </div>
              </a>
            </li>
            <li className="navigation__mobile-item">
              <a href="/wellness">
                <div className="navigation__mobile-link">
                  <span>Wellness</span>
                </div>
              </a>
            </li>
            <li className="navigation__mobile-item">
              <a href="/experiences">
                <div className="navigation__mobile-link">
                  <span>Experiences</span>
                </div>
              </a>
            </li>
            <li className="navigation__mobile-item">
              <a href="/events-nightlife">
                <div className="navigation__mobile-link">
                  <span>
                    {' '}
                    Events &amp; Nightlife
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
              </a>
            </li>
            <li className="navigation__mobile-item">
              <a href="/contact">
                <div className="navigation__mobile-link">
                  <span>Contact</span>
                </div>
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  )
}

Navigation.defaultProps = {
  navigationId: '',
}

Navigation.propTypes = {
  navigationId: PropTypes.string,
}

export default Navigation
