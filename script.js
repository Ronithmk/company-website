document.addEventListener("DOMContentLoaded", () => {

  /* ==================== THEME MANAGEMENT ==================== */
  const themeToggle = document.getElementById("themeToggle");
  
  // Check for saved theme preference or default to light mode
  const currentTheme = localStorage.getItem('theme') || 'light';
  document.body.classList.toggle('dark-mode', currentTheme === 'dark');
  
  themeToggle?.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  /* ==================== MOBILE MENU ==================== */
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  const navbar = document.getElementById("navbar");

  menuBtn?.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  // Close mobile menu when clicking a link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        navLinks.classList.remove('show');
      }
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container') && navLinks.classList.contains('show')) {
      navLinks.classList.remove('show');
    }
  });

  /* ==================== SMOOTH SCROLL ==================== */
  window.scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for fixed navbar
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Handle all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      if (targetId) {
        scrollToSection(targetId);
      }
    });
  });

  /* ==================== NAVBAR SCROLL EFFECT ==================== */
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow when scrolled
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });

  /* ==================== INTERSECTION OBSERVER ==================== */
  // Animate elements when they come into view
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, observerOptions);

  // Observe all cards and sections
  document.querySelectorAll('.service-card, .process-step, .stat-card').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  /* ==================== CONTACT FORM ==================== */
  const form = document.querySelector(".contact-form");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('.submit-btn');
      const originalText = submitBtn.innerHTML;

      // Show loading state
      submitBtn.classList.add('loading');
      submitBtn.innerHTML = '<span>Sending...</span>';
      submitBtn.disabled = true;

      const data = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        message: form.message.value.trim()
      };

      // Validate data
      if (!data.name || !data.email || !data.message) {
        showNotification('Please fill in all fields', 'error');
        submitBtn.classList.remove('loading');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        return;
      }

      try {
        const res = await fetch(
          "https://rk64r4xfv7.execute-api.ap-south-1.amazonaws.com/contact",
          {
            method: "POST",
            headers: { 
              "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
          }
        );

        if (!res.ok) throw new Error('Network response was not ok');

        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        form.reset();
        
      } catch (error) {
        console.error('Form submission error:', error);
        showNotification('Something went wrong. Please try again or email us directly.', 'error');
      } finally {
        submitBtn.classList.remove('loading');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
    });
  }

  /* ==================== NOTIFICATION SYSTEM ==================== */
  function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
      existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
      position: 'fixed',
      top: '100px',
      right: '20px',
      padding: '16px 24px',
      background: type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6',
      color: 'white',
      borderRadius: '12px',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
      zIndex: '10000',
      fontSize: '14px',
      fontWeight: '600',
      maxWidth: '400px',
      animation: 'slideInRight 0.3s ease',
      transition: 'all 0.3s ease'
    });

    document.body.appendChild(notification);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(100px)';
      setTimeout(() => notification.remove(), 300);
    }, 5000);
  }

  // Add animation keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(100px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
  `;
  document.head.appendChild(style);

  /* ==================== AI ASSISTANT ==================== */
  const fab = document.getElementById("ai-fab");
  const widget = document.getElementById("ai-widget");
  const closeBtn = document.getElementById("ai-close");

  fab?.addEventListener("click", () => {
    widget.classList.remove("hidden");
    fab.classList.add("hidden");
    
    // Focus on input if available
    const input = widget.querySelector('input:not([disabled])');
    if (input) {
      setTimeout(() => input.focus(), 300);
    }
  });

  closeBtn?.addEventListener("click", () => {
    widget.classList.add("hidden");
    fab.classList.remove("hidden");
  });

  // Close AI widget when clicking outside
  document.addEventListener('click', (e) => {
    if (!widget.classList.contains('hidden') && 
        !e.target.closest('#ai-widget') && 
        !e.target.closest('#ai-fab')) {
      widget.classList.add("hidden");
      fab.classList.remove("hidden");
    }
  });

  /* ==================== PERFORMANCE OPTIMIZATIONS ==================== */
  // Debounce scroll events
  let scrollTimeout;
  const handleScroll = () => {
    if (scrollTimeout) {
      window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
      // Scroll-dependent operations here
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // Lazy load images if any
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }

  /* ==================== PARALLAX EFFECT ==================== */
  const parallaxElements = document.querySelectorAll('.floating-card');
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach((element, index) => {
      const speed = 0.5 + (index * 0.1);
      const yPos = -(scrolled * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  }, { passive: true });

  /* ==================== ACTIVE NAV LINK ==================== */
  const sections = document.querySelectorAll('section[id]');
  
  const highlightNav = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute('id');
      const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink?.classList.add('active');
      } else {
        navLink?.classList.remove('active');
      }
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });

  /* ==================== KEYBOARD NAVIGATION ==================== */
  // ESC key to close mobile menu and AI widget
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (navLinks.classList.contains('show')) {
        navLinks.classList.remove('show');
      }
      if (!widget.classList.contains('hidden')) {
        widget.classList.add('hidden');
        fab.classList.remove('hidden');
      }
    }
  });

  /* ==================== ANALYTICS EVENTS ==================== */
  // Track button clicks for analytics (placeholder)
  document.querySelectorAll('button, .cta').forEach(element => {
    element.addEventListener('click', function() {
      const action = this.textContent.trim();
      console.log('User interaction:', action);
      // Add your analytics tracking here
      // Example: gtag('event', 'click', { 'event_category': 'button', 'event_label': action });
    });
  });

  /* ==================== COPY TO CLIPBOARD ==================== */
  // Add copy functionality for contact email (if needed)
  const emailElements = document.querySelectorAll('.contact-item');
  emailElements.forEach(item => {
    const text = item.textContent.trim();
    if (text.includes('@')) {
      item.style.cursor = 'pointer';
      item.addEventListener('click', () => {
        const email = text.match(/[\w.-]+@[\w.-]+\.\w+/)?.[0];
        if (email) {
          navigator.clipboard.writeText(email).then(() => {
            showNotification('Email copied to clipboard!', 'success');
          });
        }
      });
    }
  });

  /* ==================== PRELOAD ANIMATIONS ==================== */
  // Trigger entrance animations on load
  setTimeout(() => {
    document.querySelectorAll('.fade-in').forEach((element, index) => {
      element.style.animationDelay = `${index * 0.1}s`;
    });
  }, 100);

  /* ==================== PERFORMANCE MONITOR ==================== */
  // Log page performance (optional, for development)
  window.addEventListener('load', () => {
    if (window.performance && window.performance.timing) {
      const perfData = window.performance.timing;
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      console.log(`Page load time: ${pageLoadTime}ms`);
    }
  });

  console.log('🚀 Protoncode website initialized successfully!');
});
