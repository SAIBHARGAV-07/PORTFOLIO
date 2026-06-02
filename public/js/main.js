(function () {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  /* Theme */
  function applyTheme(theme) {
    const root = document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(theme)
    localStorage.setItem('theme', theme)
    updateThemeIcons(theme)
  }

  function getTheme() {
    return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
  }

  function updateThemeIcons(theme) {
    document.querySelectorAll('[data-theme-icon]').forEach((btn) => {
      const sun = btn.querySelector('.icon-sun')
      const moon = btn.querySelector('.icon-moon')
      if (!sun || !moon) return
      const isDark = theme === 'dark'
      sun.hidden = !isDark
      moon.hidden = isDark
      btn.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      )
    })
  }

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(getTheme() === 'dark' ? 'light' : 'dark')
    })
  })

  applyTheme(getTheme())

  /* Mobile nav */
  const navToggle = document.getElementById('nav-toggle')
  const navMobile = document.getElementById('nav-mobile')
  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      const open = navMobile.classList.toggle('is-open')
      navToggle.setAttribute('aria-expanded', String(open))
      document.body.style.overflow = open ? 'hidden' : ''
    })
    navMobile.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMobile.classList.remove('is-open')
        navToggle.setAttribute('aria-expanded', 'false')
        document.body.style.overflow = ''
      })
    })
  }

  /* Navbar scroll */
  const header = document.getElementById('header')
  if (header) {
    const onScroll = () => {
      header.classList.toggle('header--scrolled', window.scrollY > 20)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  }

  /* Render nav links */
  const navDesktop = document.getElementById('nav-desktop')
  const navMobileList = document.getElementById('nav-mobile-list')
  if (navDesktop) {
    navDesktop.innerHTML = site.nav
      .map(
        (item) =>
          `<li><a href="${item.href}" class="nav-link">${item.label}</a></li>`
      )
      .join('')
  }
  if (navMobileList) {
    navMobileList.innerHTML =
      site.nav
        .map(
          (item) =>
            `<li><a href="${item.href}" class="nav-mobile-link">${item.label}</a></li>`
        )
        .join('') +
      `<li class="nav-mobile-resume">
        <a href="${site.resumePath}" download class="btn btn-primary btn-block">Download Resume</a>
      </li>`
  }

  /* Hero */
  const heroName = document.getElementById('hero-name')
  const heroTagline = document.getElementById('hero-tagline')
  const heroPhoto = document.getElementById('hero-photo')
  const navLogo = document.getElementById('nav-logo')
  const footerName = document.getElementById('footer-name')
  const aboutText = document.getElementById('about-text')
  const aboutPhoto = document.getElementById('about-photo')
  const contactEmail = document.getElementById('contact-email')
  const contactPhone = document.getElementById('contact-phone')

  if (heroName) heroName.textContent = site.name
  if (heroTagline) heroTagline.textContent = site.tagline
  const heroBadge = document.getElementById('hero-badge')
  if (heroBadge && site.heroBadge) {
    heroBadge.innerHTML = `<span class="hero__badge-dot" aria-hidden="true"></span>${site.heroBadge}`
  }
  if (navLogo) navLogo.textContent = site.initials
  if (footerName) footerName.textContent = site.name
  if (aboutText) aboutText.textContent = site.about
  if (contactEmail) {
    contactEmail.href = `mailto:${site.email}`
    contactEmail.querySelector('.contact-value').textContent = site.email
  }
  if (contactPhone) {
    contactPhone.href = `tel:${site.phone.replace(/\s/g, '')}`
    contactPhone.querySelector('.contact-value').textContent = site.phone
  }
  ;[heroPhoto, aboutPhoto].forEach((img) => {
    if (img) {
      img.src = site.profileImage
      img.alt = site.profileAlt
    }
  })

  document.querySelectorAll('[data-resume]').forEach((el) => {
    el.href = site.resumePath
  })
  document.querySelectorAll('[data-github]').forEach((el) => {
    el.href = site.github
  })
  document.getElementById('link-linkedin')?.setAttribute('href', site.linkedin)
  document.getElementById('link-github')?.setAttribute('href', site.github)
  document.getElementById('link-vercel')?.setAttribute('href', site.vercel)
  document.getElementById('link-instagram')?.setAttribute('href', site.instagram)

  /* Skills */
  const skillsGrid = document.getElementById('skills-grid')
  if (skillsGrid) {
    skillsGrid.innerHTML = site.skills
      .map(
        (group) => `
      <article class="skill-card glass-card fade-in">
        <h3 class="skill-card__title">${group.category}</h3>
        <ul class="skill-tags">
          ${group.items.map((s) => `<li class="skill-tag">${s}</li>`).join('')}
        </ul>
      </article>`
      )
      .join('')
  }

  /* Projects */
  const projectsGrid = document.getElementById('projects-grid')
  if (projectsGrid) {
    projectsGrid.innerHTML = site.projects
      .map(
        (p) => `
      <article class="project-card glass-card fade-in">
        <div class="project-card__media">
          <img src="${p.image}" alt="${p.imageAlt}" loading="lazy" width="640" height="400" />
        </div>
        <div class="project-card__body">
          <h3 class="project-card__title">${p.title}</h3>
          <p class="project-card__subtitle">${p.subtitle}</p>
          <ul class="project-card__list">
            ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
          <div class="project-card__links">
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="link-accent">Live Demo ↗</a>
            <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="link-muted">Source Code ↗</a>
          </div>
        </div>
      </article>`
      )
      .join('')
  }

  /* Education */
  const educationList = document.getElementById('education-list')
  if (educationList) {
    educationList.innerHTML = site.education
      .map(
        (e) => `
      <li class="education-item fade-in">
        <span class="education-item__dot" aria-hidden="true"></span>
        <article class="education-card glass-card">
          <div class="education-card__head">
            <h3 class="education-card__degree">${e.degree}</h3>
            <span class="education-card__score">${e.score}</span>
          </div>
          <p class="education-card__school">${e.institution}</p>
          <p class="education-card__period">${e.period}</p>
        </article>
      </li>`
      )
      .join('')
  }

  /* Certificates */
  function encodeCertPath(path) {
    return path
      .split('/')
      .map((part, index) => (index === 0 ? part : encodeURIComponent(part)))
      .join('/')
  }

  const certificatesGrid = document.getElementById('certificates-grid')
  if (certificatesGrid) {
    const certs = site.certificates || []
    if (certs.length === 0) {
      certificatesGrid.innerHTML = `
        <p class="certificates-empty glass-card fade-in">
          Certificates will appear here. Add files to the <code>certificates/</code> folder and list them in <code>js/data.js</code>.
        </p>`
    } else {
      certificatesGrid.innerHTML = certs
        .map((cert) => {
          const filePath = cert.file ? encodeCertPath(cert.file) : ''
          const viewUrl = cert.credentialUrl || filePath
          const isImage =
            (cert.image && /\.(jpe?g|png|webp|gif)$/i.test(cert.image)) ||
            (cert.file && /\.(jpe?g|png|webp|gif)$/i.test(cert.file))
          const isPdf = cert.file && /\.pdf$/i.test(cert.file)
          const imgSrc = cert.image || (isImage ? filePath : '')

          let media = ''
          if (imgSrc) {
            media = `<img class="cert-card__img" src="${imgSrc}" alt="${cert.title} certificate" loading="lazy" />`
          } else if (isPdf) {
            media = `<div class="cert-card__icon cert-card__icon--pdf" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M10 13h4M10 17h4M10 9h1"/>
                </svg>
                <span>PDF</span>
              </div>`
          } else {
            media = `<div class="cert-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
                </svg>
              </div>`
          }

          const issuer = cert.issuer
            ? `<p class="cert-card__issuer">${cert.issuer}</p>`
            : ''
          const date = cert.date
            ? `<p class="cert-card__date">${cert.date}</p>`
            : ''
          const link = viewUrl
            ? `<a href="${viewUrl}" target="_blank" rel="noopener noreferrer" class="link-accent">View certificate ↗</a>`
            : ''

          return `
        <article class="cert-card glass-card fade-in">
          ${media}
          <div class="cert-card__body">
            <h3 class="cert-card__title">${cert.title}</h3>
            ${issuer}
            ${date}
            ${link}
          </div>
        </article>`
        })
        .join('')
    }
  }

  /* Achievements */
  const achievementsList = document.getElementById('achievements-list')
  if (achievementsList) {
    achievementsList.innerHTML = site.achievements
      .map(
        (a) => `
      <li class="achievement-item glass-card fade-in">
        <svg class="achievement-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
        </svg>
        <span>${a}</span>
      </li>`
      )
      .join('')
  }

  document.getElementById('footer-year').textContent =
    String(new Date().getFullYear())

  /* Scroll reveal (after dynamic content is rendered) */
  function initScrollReveal() {
    const fadeElements = document.querySelectorAll('.fade-in')
    if (prefersReducedMotion) {
      fadeElements.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '-60px 0px', threshold: 0.1 }
    )
    fadeElements.forEach((el) => observer.observe(el))
  }

  initScrollReveal()
})()
