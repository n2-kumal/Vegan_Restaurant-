// style.js – Pure Leaf website interactions

window.addEventListener("DOMContentLoaded", () => {
  // Update footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Swiper initialization
  if (typeof Swiper !== "undefined") {
    const swiper = new Swiper(".ember-swiper", {
      loop: true,
      spaceBetween: 12,
      slidesPerView: 1.1,
      centeredSlides: true,
      pagination: { el: ".swiper-pagination", clickable: true },
      breakpoints: {
        768: { slidesPerView: 2.2, centeredSlides: false },
        992: { slidesPerView: 3, centeredSlides: false },
      },
    });

    // Custom navigation buttons
    document.getElementById("prevSlide")?.addEventListener("click", () => swiper.slidePrev());
    document.getElementById("nextSlide")?.addEventListener("click", () => swiper.slideNext());
  } else {
    console.error("Swiper not loaded");
  }

  // Smooth scroll for internal anchor links
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(link => {
    link.addEventListener("click", e => {
      const targetId = link.getAttribute("href");
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // GSAP entrance animations
  if (window.gsap) {
    gsap.from(".hero-title", { y: 18, opacity: 0, duration: 0.8, ease: "power2.out" });
    gsap.from(".hero-subtitle", { y: 14, opacity: 0, duration: 0.8, delay: 0.15, ease: "power2.out" });
    gsap.from(".hero-badges .badge-pill", { y: 10, opacity: 0, duration: 0.55, stagger: 0.08, delay: 0.3, ease: "power2.out" });
    gsap.from(".hero-image-card", { y: 18, opacity: 0, duration: 0.8, delay: 0.2, ease: "power2.out" });
  }

  // Booking form handler
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", e => {
      e.preventDefault();
      alert("Thank you! Your booking request has been sent (demo).");
      const modal = bootstrap.Modal.getInstance(document.getElementById("bookingModal"));
      modal.hide();
      bookingForm.reset();
    });
  }
});