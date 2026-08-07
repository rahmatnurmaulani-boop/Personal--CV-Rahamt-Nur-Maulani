document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. Efek Scroll Reveal
  // ==========================================
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ==========================================
  // 2. Efek Animasi Skill Bar
  // ==========================================
  const skillBars = document.querySelectorAll(".skill-progress");
  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const targetWidth = entry.target.getAttribute("data-width");
          entry.target.style.width = targetWidth;
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  skillBars.forEach((bar) => skillObserver.observe(bar));

  // ==========================================
  // 3. Efek Active Link Sidebar & Back To Top Status
  // ==========================================
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("aside nav a");
  const backToTopBtn = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - sectionHeight / 3) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("text-indigo-600", "bg-indigo-50");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("text-indigo-600", "bg-indigo-50");
      }
    });

    // Toggle Tombol Back to Top
    if (backToTopBtn) {
      if (window.scrollY > 400) {
        backToTopBtn.classList.remove("opacity-0", "pointer-events-none");
        backToTopBtn.classList.add("opacity-100", "pointer-events-auto");
      } else {
        backToTopBtn.classList.add("opacity-0", "pointer-events-none");
        backToTopBtn.classList.remove("opacity-100", "pointer-events-auto");
      }
    }
  });

  // ==========================================
  // 4. Typing Effect pada Hero Title
  // ==========================================
  const typingElement = document.getElementById("typing-text");
  if (typingElement) {
    const words = ["Web Developer", "Physics Teacher", "EdTech Enthusiast"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const currentWord = words[wordIndex];

      if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
      }

      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // Tahan kata selama 2 detik
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
      }

      setTimeout(type, typeSpeed);
    }

    type();
  }

  // ==========================================
  // 5. Portfolio Lightbox Modal (Preview Gambar)
  // ==========================================
  const modal = document.getElementById("image-modal");
  const modalImg = document.getElementById("modal-img");
  const closeModal = document.getElementById("close-modal");

  if (modal && modalImg) {
    document.querySelectorAll(".portfolio-item img").forEach((img) => {
      img.addEventListener("click", (e) => {
        e.stopPropagation();
        modalImg.src = img.src;
        modal.classList.remove("hidden");
        modal.classList.add("flex");
      });
    });

    const hideModal = () => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    };

    if (closeModal) closeModal.addEventListener("click", hideModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) hideModal();
    });
  }
});

// ==========================================
// 6. Filtering Portfolio
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      filterBtns.forEach((b) => {
        b.classList.remove("bg-indigo-600", "text-white", "shadow-md");
        b.classList.add("text-gray-600", "hover:text-indigo-600");
      });

      this.classList.add("bg-indigo-600", "text-white", "shadow-md");
      this.classList.remove("text-gray-600", "hover:text-indigo-600");

      const filterValue = this.getAttribute("data-filter");

      portfolioItems.forEach((item) => {
        if (filterValue === "all" || item.classList.contains(filterValue)) {
          item.classList.remove("hidden");
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "scale(1)";
          }, 50);
        } else {
          item.style.opacity = "0";
          item.style.transform = "scale(0.95)";
          setTimeout(() => {
            item.classList.add("hidden");
          }, 300);
        }
      });
    });
  });
});

// ==========================================
// 7. Mobile Navigation Toggle
// ==========================================
const mobileBtn = document.getElementById("mobile-menu-btn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebar-overlay");
const navLinks = document.querySelectorAll(".nav-link");

function toggleSidebar() {
  sidebar.classList.toggle("-translate-x-full");
  overlay.classList.toggle("hidden");
}

if (mobileBtn && sidebar && overlay) {
  mobileBtn.addEventListener("click", toggleSidebar);
  overlay.addEventListener("click", toggleSidebar);

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 1024) {
        toggleSidebar();
      }
    });
  });
}
