const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const testimonials = [
  {
    quote: "Ikirenga has that rare ability to zoom out and see the big picture, then zoom in and obsess over all the little things that make an experience feel truly special.",
    name: "Jordan Miller",
    role: "Founder, Lumen Arts",
    initials: "JM"
  },
  {
    quote: "Thoughtful, sharp, and genuinely great to work with. Ikirenga brought clarity to a messy problem and gave our team something we’re proud to put into the world.",
    name: "Sam Rivera",
    role: "Product Lead, Fieldnotes",
    initials: "SR"
  },
  {
    quote: "The rare creative partner who can dream big and sweat the details. Our new brand feels more like us than we ever thought possible.",
    name: "Taylor Chen",
    role: "Co-founder, Goodkind",
    initials: "TC"
  }
];

let activeTestimonial = 0;
const quoteText = document.querySelector(".quote-text");
const quoteName = document.querySelector(".quote-name");
const quoteRole = document.querySelector(".quote-role");
const quoteAvatar = document.querySelector(".avatar");
const quoteCount = document.querySelector(".quote-count");

document.querySelectorAll(".quote-arrow").forEach((button) => {
  button.addEventListener("click", () => {
    activeTestimonial = (activeTestimonial + Number(button.dataset.direction) + testimonials.length) % testimonials.length;
    const testimonial = testimonials[activeTestimonial];
    quoteText.textContent = testimonial.quote;
    quoteName.textContent = testimonial.name;
    quoteRole.textContent = testimonial.role;
    quoteAvatar.textContent = testimonial.initials;
    quoteCount.innerHTML = `0${activeTestimonial + 1} <span>/</span> 0${testimonials.length}`;
  });
});

document.querySelector("#year").textContent = String(new Date().getFullYear());

const revealItems = document.querySelectorAll(".section-label, .intro-content, .skill-card, .project-card, .project-cta, .timeline-item, .service-row, .testimonial-body, .contact-layout");

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => {
    item.setAttribute("data-reveal", "");
    revealObserver.observe(item);
  });
}
