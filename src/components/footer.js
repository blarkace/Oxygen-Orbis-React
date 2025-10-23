import React from 'react'
import { Link } from 'react-router-dom'

import Script from 'dangerous-html/react'

import './footer.css'

const Footer = (props) => {
  return (
    <div className="footer-container1">
      <div className="footer-container2">
        <div className="footer-container3">
          <Script
            html={`<style>
@media (prefers-reduced-motion: reduce) {
.footer-luxury * {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="footer-container4">
        <div className="footer-container5">
          <Script
            html={`<script defer data-name="footer-oxygen-orbis">
(function(){
  // Newsletter Form Handling
  const newsletterForm = document.getElementById("footer-newsletter-form")
  const newsletterStatus = document.getElementById("footer-newsletter-status")

  if (newsletterForm && newsletterStatus) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault()

      const emailInput = document.getElementById("footer-newsletter-email")
      const email = emailInput.value.trim()

      // Simple email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+\$/

      if (emailRegex.test(email)) {
        newsletterStatus.textContent = "Thank you for subscribing!"
        newsletterStatus.className = "footer-newsletter-status success"
        emailInput.value = ""

        // Clear message after 5 seconds
        setTimeout(function () {
          newsletterStatus.textContent = ""
          newsletterStatus.className = "footer-newsletter-status"
        }, 5000)
      } else {
        newsletterStatus.textContent = "Please enter a valid email address."
        newsletterStatus.className = "footer-newsletter-status error"
      }
    })
  }

  // Scroll to Top Button
  const scrollTopButton = document.getElementById("footer-scroll-top")

  if (scrollTopButton) {
    // Show/hide button based on scroll position
    window.addEventListener("scroll", function () {
      if (window.scrollY > 500) {
        scrollTopButton.classList.add("visible")
      } else {
        scrollTopButton.classList.remove("visible")
      }
    })

    // Scroll to top smoothly
    scrollTopButton.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    })
  }

  // Animate elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe footer sections
  const footerSections = document.querySelectorAll(
    ".footer-brand-section, .footer-links-section, .footer-contact-section, .footer-newsletter-section"
  )
  footerSections.forEach(function (section) {
    section.style.opacity = "0"
    section.style.transform = "translateY(2rem)"
    section.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out"
    observer.observe(section)
  })
})()
</script>`}
          ></Script>
        </div>
      </div>
      <footer id="footer-oxygen-orbis" className="footer-luxury">
        <div className="footer-decorative-overlay"></div>
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-brand-section">
              <div className="footer-logo-wrapper">
                <h2 className="footer-logo-text">Oxygen Orbis Resort</h2>
                <div className="footer-logo-accent"></div>
              </div>
              <p className="footer-tagline">Luxury. Leisure. Lifestyle.</p>
              <p className="footer-description">
                {' '}
                Experience world-class hospitality in the heart of Ibadan, where
                every moment is crafted for your comfort and every detail speaks
                of elegance.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <div className="footer-social-section">
                <h3 className="footer-social-title">Connect With Us</h3>
                <div className="footer-social-links">
                  <a
                    href="https://www.instagram.com/oxygenorbis"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <div
                      rel="noopener noreferrer"
                      target="_blank"
                      aria-label="Follow us on Instagram"
                      className="footer-footer-social-link1 footer-social-link"
                    >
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
                          <rect
                            x="2"
                            y="2"
                            rx="5"
                            ry="5"
                            width="20"
                            height="20"
                          ></rect>
                          <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01"></path>
                        </g>
                      </svg>
                      <span>Instagram</span>
                    </div>
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <div
                      rel="noopener noreferrer"
                      target="_blank"
                      aria-label="Follow us on Facebook"
                      className="footer-social-link"
                    >
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>Facebook</span>
                    </div>
                  </a>
                  <a
                    href="https://tiktok.com/@oxygenorbis"
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <div
                      rel="noopener noreferrer"
                      target="_blank"
                      aria-label="Follow us on TikTok"
                      className="footer-social-link"
                    >
                      <svg
                        width="24"
                        xmlns="http://www.w3.org/2000/svg"
                        height="24"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M12 2v20m0-20a4 4 0 0 0 4 4v3a7 7 0 0 1-4-1.5V18a6 6 0 1 1-6-6c.34 0 .68.03 1 .09"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      <span>TikTok</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className="footer-links-section">
              <h3 className="footer-section-title">Quick Links</h3>
              <ul className="footer-links-list">
                <Link to="/">
                  <li className="footer-li1">
                    <div className="footer-link">
                      <span>Home</span>
                    </div>
                  </li>
                </Link>
                <li>
                  <Link to="/rooms-booking">
                    <div className="footer-footer-link2 footer-link">
                      <span>Rooms &amp; Booking</span>
                    </div>
                  </Link>
                </li>
                <Link to="/dining-lounge">
                  <li className="footer-li3">
                    <div className="footer-link">
                      <span>Dining &amp; Lounge</span>
                    </div>
                  </li>
                </Link>
                <Link to="/menu">
                  <li className="footer-li4">
                    <div className="footer-link">
                      <span>Menu</span>
                    </div>
                  </li>
                </Link>
                <Link to="/wellness">
                  <li className="footer-li5">
                    <div className="footer-link">
                      <span>Wellness</span>
                    </div>
                  </li>
                </Link>
                <Link to="/experiences">
                  <li className="footer-li6">
                    <div className="footer-link">
                      <span>Experiences</span>
                    </div>
                  </li>
                </Link>
                <Link to="/events-nightlife">
                  <li className="footer-li7">
                    <div className="footer-link">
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
                  </li>
                </Link>
                <Link to="/contact">
                  <li className="footer-li8">
                    <div className="footer-link">
                      <span>Contact</span>
                    </div>
                  </li>
                </Link>
              </ul>
            </div>
            <div className="footer-contact-section">
              <h3 className="footer-section-title">Get in Touch</h3>
              <ul className="footer-contact-list">
                <li className="footer-contact-item">
                  <div className="footer-contact-icon">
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
                        <path d="M17.97 9.304A8 8 0 0 0 2 10c0 4.69 4.887 9.562 7.022 11.468m12.356-4.842a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"></path>
                        <circle r="3" cx="10" cy="10"></circle>
                      </g>
                    </svg>
                  </div>
                  <div className="footer-contact-content">
                    <span className="footer-contact-label">Location</span>
                    <span className="footer-contact-value">
                      Ibadan, Nigeria
                    </span>
                  </div>
                </li>
                <li className="footer-contact-item">
                  <div className="footer-contact-icon">
                    <svg
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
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
                  </div>
                  <a href="tel:+2348060648413">
                    <div className="footer-footer-contact-content2 footer-contact-content">
                      <span className="footer-contact-label">
                        Phone &amp; WhatsApp
                      </span>
                      <div className="footer-contact-link footer-contact-value">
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
                    </div>
                  </a>
                </li>
                <li className="footer-contact-item">
                  <div className="footer-contact-icon">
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
                        <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path>
                        <rect x="2" y="4" rx="2" width="20" height="16"></rect>
                      </g>
                    </svg>
                  </div>
                  <a href="mailto:bookings.oxygenorbis@gmail.com?subject=Enquiry">
                    <div className="footer-footer-contact-content3 footer-contact-content">
                      <span className="footer-contact-label">Email</span>
                      <div className="footer-contact-link footer-contact-value">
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
                    </div>
                  </a>
                </li>
                <li className="footer-contact-item">
                  <div className="footer-contact-icon">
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
                        <path d="M12 6v6l4 2"></path>
                        <circle r="10" cx="12" cy="12"></circle>
                      </g>
                    </svg>
                  </div>
                  <div className="footer-contact-content">
                    <span className="footer-contact-label">Open Hours</span>
                    <span className="footer-contact-value">
                      24/7 for accommodation
                    </span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="footer-newsletter-section">
              <h3 className="footer-section-title">Stay Updated</h3>
              <p className="footer-newsletter-description">
                {' '}
                Subscribe to our newsletter for exclusive offers and updates.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <form
                id="footer-newsletter-form"
                className="footer-newsletter-form"
              >
                <div className="footer-newsletter-input-wrapper">
                  <input
                    type="email"
                    id="footer-newsletter-email"
                    required="true"
                    aria-label="Email address"
                    placeholder="Enter your email"
                    className="footer-newsletter-input"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="footer-newsletter-button"
                  >
                    <svg
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                      height="24"
                      viewBox="0 0 24 24"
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
                  </button>
                </div>
                <div
                  id="footer-newsletter-status"
                  className="footer-newsletter-status"
                ></div>
              </form>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <p className="footer-copyright">
                {' '}
                © 2025 Oxygen Orbis Resort. All Rights Reserved.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <div className="footer-bottom-links">
                <a href="#privacy">
                  <div className="footer-bottom-link">
                    <span>Privacy Policy</span>
                  </div>
                </a>
                <span className="footer-bottom-divider">•</span>
                <a href="#terms">
                  <div className="footer-bottom-link">
                    <span>Terms of Service</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
        <button
          id="footer-scroll-top"
          aria-label="Scroll to top"
          className="footer-scroll-top"
        >
          <svg
            width="24"
            xmlns="http://www.w3.org/2000/svg"
            height="24"
            viewBox="0 0 24 24"
          >
            <path
              d="m5 12l7-7l7 7m-7 7V5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
          </svg>
        </button>
      </footer>
    </div>
  )
}

export default Footer
