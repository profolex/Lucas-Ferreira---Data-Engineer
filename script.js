/* ==========================================================================
   LUCAS FERREIRA - PORTFOLIO INTERACTIVITY SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide vector icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 1) HEADER SCROLL EFFECT
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2) MOBILE MENU TOGGLE
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = navMenu.querySelectorAll('a');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('mobile-active');
      // Toggle menu icon between burger and close
      const icon = mobileToggle.querySelector('i');
      if (navMenu.classList.contains('mobile-active')) {
        icon.setAttribute('data-lucide', 'x');
      } else {
        icon.setAttribute('data-lucide', 'menu');
      }
      lucide.createIcons();
    });

    // Close menu when clicking links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('mobile-active');
        const icon = mobileToggle.querySelector('i');
        icon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
      });
    });
  }

  // 3) SCROLL REVEAL ANIMATIONS (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal');
  const revealOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, revealOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // 4) SCROLL SPY (Highlight active section link)
  const sections = document.querySelectorAll('section[id], header');
  const scrollSpyObserverOptions = {
    threshold: 0.25,
    rootMargin: '-80px 0px -40% 0px'
  };

  const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        // Find corresponding nav item
        const activeLink = document.querySelector(`nav ul li a[href="#${id}"]`);
        
        if (activeLink) {
          // Remove active from all
          document.querySelectorAll('nav ul li').forEach(li => {
            li.classList.remove('active');
          });
          // Add active to current
          activeLink.parentElement.classList.add('active');
        }
      }
    });
  }, scrollSpyObserverOptions);

  sections.forEach(sec => {
    scrollSpyObserver.observe(sec);
  });

  // 5) DYNAMIC PIPELINE THROUGHPUT SIMULATOR (Hero Section)
  // Periodically updates telemetry stats in the hero background/meta to look like an active terminal
  const throughputLabel = document.createElement('span');
  throughputLabel.style.marginLeft = '1.5rem';
  throughputLabel.style.color = 'var(--text-muted)';
  throughputLabel.style.fontFamily = 'var(--font-mono)';
  throughputLabel.style.fontSize = '0.8rem';
  
  const heroMeta = document.querySelector('.hero-meta');
  if (heroMeta) {
    heroMeta.appendChild(throughputLabel);
    
    function updateTelemetry() {
      const rate = (12.4 + Math.random() * 6.2).toFixed(1);
      const latency = Math.floor(65 + Math.random() * 35);
      const records = Math.floor(Math.random() * 50) + 120;
      throughputLabel.innerHTML = `<i data-lucide="activity" style="display:inline-block;width:12px;height:12px;vertical-align:middle;margin-right:4px;"></i> Flow: ${rate} MB/s | Latency: ${latency}ms`;
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
    }
    
    updateTelemetry();
    setInterval(updateTelemetry, 3000);
  }

  // 6) INTERACTIVE CONSOLE LOGS FOR PROJECTS
  // Runs a subtle terminal animation when hovering over a card
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach(card => {
    const consoleOverlay = card.querySelector('.project-console-overlay');
    const logsContainer = card.querySelector('.console-logs');
    
    if (consoleOverlay && logsContainer) {
      const originalLogsHTML = logsContainer.innerHTML;
      
      // When card is hovered, simulate typing or lines printing
      card.addEventListener('mouseenter', () => {
        logsContainer.innerHTML = '';
        const lines = originalLogsHTML.trim().split('</div>');
        let currentLineIndex = 0;
        
        function printNextLine() {
          if (currentLineIndex < lines.length - 1) {
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = lines[currentLineIndex] + '</div>';
            const cleanLine = tempDiv.firstChild;
            
            if (cleanLine) {
              logsContainer.appendChild(cleanLine);
              logsContainer.scrollTop = logsContainer.scrollHeight;
            }
            
            currentLineIndex++;
            setTimeout(printNextLine, 120 + Math.random() * 100);
          }
        }
        
        printNextLine();
      });
      
      card.addEventListener('mouseleave', () => {
        // Reset console back to complete state immediately on leave
        setTimeout(() => {
          logsContainer.innerHTML = originalLogsHTML;
        }, 300);
      });
    }
  });

  // 7) CONTACT FORM VALIDATION & SIMULATION
  const contactForm = document.getElementById('contact-form');
  const formSubmitBtn = document.getElementById('form-submit-btn');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formSubmitBtn && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get values
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const company = document.getElementById('form-company').value;
      const message = document.getElementById('form-message').value;

      // Disable button
      formSubmitBtn.disabled = true;
      formSubmitBtn.innerHTML = `Running Pipeline... <i data-lucide="loader-2" class="pulsing" style="animation: spin 1s linear infinite;"></i>`;
      lucide.createIcons();

      // Simulation sequences representing pipeline ingestion
      formStatus.className = 'form-status success';
      formStatus.style.display = 'flex';
      formStatus.innerHTML = `<span>[CONNECTING] Initializing mail gateway...</span>`;
      
      setTimeout(() => {
        formStatus.innerHTML = `<span>[PROCESSING] Mapping schema for sender details...</span>`;
        
        setTimeout(() => {
          formStatus.innerHTML = `<span>[INGESTING] Validating and encrypting payload...</span>`;
          
          setTimeout(() => {
            // Completed
            formSubmitBtn.disabled = false;
            formSubmitBtn.innerHTML = `Discuss Data Infrastructure <i data-lucide="check"></i>`;
            
            formStatus.innerHTML = `<i data-lucide="check-circle" style="color:var(--accent-teal)"></i> <span>[SUCCESS] Message loaded into pipeline. Lucas will respond shortly!</span>`;
            lucide.createIcons();
            
            // Clear inputs
            contactForm.reset();
            
            // Hide success message after 8 seconds
            setTimeout(() => {
              formStatus.style.display = 'none';
              formSubmitBtn.innerHTML = `Discuss Data Infrastructure <i data-lucide="send"></i>`;
              lucide.createIcons();
            }, 8000);
            
          }, 1200);
        }, 1200);
      }, 1000);
    });
  }
});

// Basic spinner rotation keyframe injection
const style = document.createElement('style');
style.textContent = `
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
`;
document.head.appendChild(style);
