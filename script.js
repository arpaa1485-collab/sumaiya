document.addEventListener("DOMContentLoaded", () => {
  // 1. Staggered Entrance Animation for Hero Text
  const animatedElements = document.querySelectorAll(".animate-text");
  animatedElements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add("visible");
    }, index * 150);
  });

  // 2. Subtle Mouse Parallax Effect on Hero Image
  const heroSection = document.querySelector(".hero-section");
  const heroImg = document.querySelector(".hero-img");

  if (heroSection && heroImg) {
    heroSection.addEventListener("mousemove", (e) => {
      const { innerWidth, innerHeight } = window;
      const xOffset = (e.clientX / innerWidth - 0.5) * 18;
      const yOffset = (e.clientY / innerHeight - 0.5) * 18;

      heroImg.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });

    // Reset position smoothly when mouse leaves section
    heroSection.addEventListener("mouseleave", () => {
      heroImg.style.transform = "translate(0px, 0px)";
    });
  }
});

// navigation bar
// Mobile Menu Toggle & Scroll Effect
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });
}

// Darken navbar background slightly on scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// footer
// Dynamic Copyright Year
const yearSpan = document.getElementById("currentYear");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Smooth Back to Top Scroll
const backToTopBtn = document.getElementById("backToTop");
if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
} 
// about section code
// Scroll-Triggered Reveal & Animated Stat Counters for About Section
document.addEventListener('DOMContentLoaded', () => {
  const aboutSection = document.getElementById('about');
  const aboutReveals = aboutSection ? aboutSection.querySelectorAll('.reveal') : [];
  const statCounters = document.querySelectorAll('.stat-value');
  let countersStarted = false;

  const animateCounters = () => {
    statCounters.forEach((counter) => {
      const target = +counter.getAttribute('data-target');
      const duration = 1600; // ms
      const stepTime = 20;
      const increment = target / (duration / stepTime);
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.ceil(current);
          setTimeout(updateCounter, stepTime);
        } else {
          counter.textContent = target;
        }
      };

      updateCounter();
    });
  };

  if (aboutSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            aboutReveals.forEach((el, idx) => {
              setTimeout(() => el.classList.add('active'), idx * 150);
            });

            if (!countersStarted) {
              animateCounters();
              countersStarted = true;
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(aboutSection);
  }
});
// skril section code
// Skills Category Filter & Animated Progress Bars
document.addEventListener('DOMContentLoaded', () => {
  const skillsSection = document.getElementById('skills');
  if (!skillsSection) return;

  const tabs = skillsSection.querySelectorAll('.skill-tab');
  const cards = skillsSection.querySelectorAll('.skill-card');
  const skillReveals = skillsSection.querySelectorAll('.reveal');
  let barsAnimated = false;

  const animateSkillBars = () => {
    cards.forEach((card) => {
      const fill = card.querySelector('.skill-bar-fill');
      const percentEl = card.querySelector('.skill-percent');
      const target = percentEl ? +percentEl.getAttribute('data-percent') : 0;
      const widthVal = fill ? fill.getAttribute('data-width') : `${target}%`;

      if (fill) {
        requestAnimationFrame(() => {
          fill.style.width = widthVal;
        });
      }

      if (percentEl && target > 0) {
        const duration = 1000;
        const stepTime = 20;
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            percentEl.textContent = `${target}%`;
            clearInterval(timer);
          } else {
            percentEl.textContent = `${Math.round(current)}%`;
          }
        }, stepTime);
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          skillReveals.forEach((el, idx) => {
            setTimeout(() => el.classList.add('active'), idx * 80);
          });

          if (!barsAnimated) {
            animateSkillBars();
            barsAnimated = true;
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  observer.observe(skillsSection);

  // Category Filtering
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const selectedCategory = tab.getAttribute('data-category');

      tabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      cards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        const matches = selectedCategory === 'all' || cardCategory === selectedCategory;

        if (matches) {
          card.classList.remove('is-hidden');
          card.classList.add('active');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
});
// project section code
// Projects Category Filtering, Scroll Reveal & Case Study Modal
document.addEventListener('DOMContentLoaded', () => {
  const projectsSection = document.getElementById('projects');
  if (!projectsSection) return;

  const filterBtns = projectsSection.querySelectorAll('.project-filter');
  const projectCards = projectsSection.querySelectorAll('.project-card');
  const projectReveals = projectsSection.querySelectorAll('.reveal');

  // 1. Scroll Reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          projectReveals.forEach((el, idx) => {
            setTimeout(() => el.classList.add('active'), idx * 100);
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  observer.observe(projectsSection);

  // 2. Category Filtering
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('is-hidden');
          card.classList.add('active');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  // 3. Case Study Quick-View Modal
  const modal = document.getElementById('projectModal');
  const previewBtns = projectsSection.querySelectorAll('.btn-preview');
  const closeTriggers = modal ? modal.querySelectorAll('[data-close-modal]') : [];

  const openModal = (btn) => {
    if (!modal) return;
    document.getElementById('modalTitle').textContent = btn.dataset.title || '';
    document.getElementById('modalRole').textContent = btn.dataset.role || '';
    document.getElementById('modalSummary').textContent = btn.dataset.summary || '';
    document.getElementById('modalStack').textContent = btn.dataset.stack || '';
    document.getElementById('modalLiveLink').href = btn.dataset.live || '#';
    document.getElementById('modalCodeLink').href = btn.dataset.code || '#';

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  previewBtns.forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn));
  });

  closeTriggers.forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });
});
// gallery
// Gallery Category Filtering, Scroll Reveal & Lightbox Navigation
document.addEventListener('DOMContentLoaded', () => {
  const gallerySection = document.getElementById('gallery');
  if (!gallerySection) return;

  const filterBtns = gallerySection.querySelectorAll('.gallery-filter');
  const galleryItems = Array.from(gallerySection.querySelectorAll('.gallery-item'));
  const galleryReveals = gallerySection.querySelectorAll('.reveal');

  // 1. Scroll Reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          galleryReveals.forEach((el, idx) => {
            setTimeout(() => el.classList.add('active'), idx * 80);
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  observer.observe(gallerySection);

  // 2. Category Filtering
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-gallery-filter');

      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      galleryItems.forEach((item) => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.classList.remove('is-hidden');
          item.classList.add('active');
        } else {
          item.classList.add('is-hidden');
        }
      });
    });
  });

  // 3. Lightbox Viewer
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const closeEls = lightbox ? lightbox.querySelectorAll('[data-close-lightbox]') : [];

  let visibleTriggers = [];
  let currentIndex = 0;

  const refreshVisibleTriggers = () => {
    visibleTriggers = galleryItems
      .filter((item) => !item.classList.contains('is-hidden'))
      .map((item) => item.querySelector('.gallery-trigger'))
      .filter(Boolean);
  };

  const renderSlide = (index) => {
    if (!visibleTriggers.length || !lightboxImg) return;
    currentIndex = (index + visibleTriggers.length) % visibleTriggers.length;
    const trigger = visibleTriggers[currentIndex];

    lightboxImg.src = trigger.dataset.src || '';
    lightboxImg.alt = trigger.dataset.caption || 'Gallery image preview';
    if (lightboxTag) lightboxTag.textContent = trigger.dataset.tag || '';
    if (lightboxCaption) lightboxCaption.textContent = trigger.dataset.caption || '';
  };

  const openLightbox = (trigger) => {
    if (!lightbox) return;
    refreshVisibleTriggers();
    const idx = visibleTriggers.indexOf(trigger);
    renderSlide(idx >= 0 ? idx : 0);

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  galleryItems.forEach((item) => {
    const trigger = item.querySelector('.gallery-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => openLightbox(trigger));
    }
  });

  if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));

  closeEls.forEach((el) => el.addEventListener('click', closeLightbox));

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') renderSlide(currentIndex + 1);
  });
});