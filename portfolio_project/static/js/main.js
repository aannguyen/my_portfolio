// DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  initializeAnimations()
  initializeFormValidation()
  initializeNavigation()
  initializeScrollEffects()
})

// Initialize animations
function initializeAnimations() {
  const elements = document.querySelectorAll(".card, .fade-in")
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in")
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  elements.forEach((el) => {
    observer.observe(el)
  })
}

// Form validation
function initializeFormValidation() {
  const contactForm = document.getElementById("contactForm")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      if (!validateContactForm()) {
        e.preventDefault()
        showNotification("Vui lòng điền đủ thông tin bắt buộc", "danger")
      }
    })
  }

  // Real-time validation
  const inputs = document.querySelectorAll(".form-control")
  inputs.forEach((input) => {
    input.addEventListener("blur", function () {
      validateField(this)
    })

    input.addEventListener("input", function () {
      if (this.classList.contains("is-invalid")) {
        validateField(this)
      }
    })
  })
}

function validateField(field) {
  const value = field.value.trim()
  const name = field.name

  let isValid = true

  if (name === "name") {
    isValid = value.length >= 2
  } else if (name === "email") {
    isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  } else if (name === "subject") {
    isValid = value.length >= 5
  } else if (name === "message") {
    isValid = value.length >= 10
  }

  if (isValid) {
    field.classList.remove("is-invalid")
    field.classList.add("is-valid")
  } else {
    field.classList.remove("is-valid")
    field.classList.add("is-invalid")
  }

  return isValid
}

function validateContactForm() {
  const form = document.getElementById("contactForm")
  if (!form) return true

  const fields = form.querySelectorAll(".form-control[required]")
  let isValid = true

  fields.forEach((field) => {
    if (!validateField(field)) {
      isValid = false
    }
  })

  return isValid
}

// Navigation active link
function initializeNavigation() {
  const currentPath = window.location.pathname
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link")

  navLinks.forEach((link) => {
    const href = link.getAttribute("href")
    if (href === currentPath || (currentPath === "/" && href === "/")) {
      link.classList.add("active")
    } else {
      link.classList.remove("active")
    }
  })
}

// Scroll effects
function initializeScrollEffects() {
  let lastScrollTop = 0
  const navbar = document.querySelector(".navbar")

  if (!navbar) return

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop

    if (scrollTop > lastScrollTop) {
      // Scrolling down
      navbar.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.15)"
    } else {
      // Scrolling up
      navbar.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.1)"
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop
  })

  // Back to top button
  const backToTopBtn = createBackToTopButton()
  document.body.appendChild(backToTopBtn)

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add("show")
    } else {
      backToTopBtn.classList.remove("show")
    }
  })

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  })
}

// Create back to top button
function createBackToTopButton() {
  const btn = document.createElement("button")
  btn.innerHTML = '<i class="fas fa-arrow-up"></i>'
  btn.className = "back-to-top"
  btn.setAttribute("aria-label", "Back to top")
  return btn
}

// Notification
function showNotification(message, type = "info") {
  const alertDiv = document.createElement("div")
  alertDiv.className = `alert alert-${type} alert-dismissible fade show`
  alertDiv.setAttribute("role", "alert")
  alertDiv.innerHTML = `
    ${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
  `

  const container = document.querySelector("main")
  container.insertBefore(alertDiv, container.firstChild)

  setTimeout(() => {
    alertDiv.remove()
  }, 5000)
}

// Search functionality for blog
function searchBlog(query) {
  const posts = document.querySelectorAll("[data-blog-post]")
  const lowerQuery = query.toLowerCase()

  posts.forEach((post) => {
    const title = post.getAttribute("data-blog-title").toLowerCase()
    const category = post.getAttribute("data-blog-category").toLowerCase()

    if (title.includes(lowerQuery) || category.includes(lowerQuery)) {
      post.style.display = "block"
      post.classList.add("fade-in")
    } else {
      post.style.display = "none"
    }
  })
}

// Filter projects by category
function filterProjects(category) {
  const projects = document.querySelectorAll("[data-project-category]")

  if (category === "all") {
    projects.forEach((project) => {
      project.style.display = "block"
      project.classList.add("fade-in")
    })
  } else {
    projects.forEach((project) => {
      if (project.getAttribute("data-project-category") === category) {
        project.style.display = "block"
        project.classList.add("fade-in")
      } else {
        project.style.display = "none"
      }
    })
  }
}

// Lazy load images
function initLazyLoad() {
  const images = document.querySelectorAll("img[data-src]")

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.removeAttribute("data-src")
        imageObserver.unobserve(img)
      }
    })
  })

  images.forEach((img) => imageObserver.observe(img))
}

// Export functions for global use
window.portfolio = {
  searchBlog,
  filterProjects,
  validateField,
  showNotification,
}
