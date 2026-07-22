const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav-menu]");
const parallaxTarget = document.querySelector("[data-parallax]");
const revealItems = document.querySelectorAll(".section-reveal");
const galleryButtons = document.querySelectorAll("[data-lightbox]");
const lightbox = document.querySelector("[data-lightbox-modal]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxClose = document.querySelector("[data-lightbox-close]");
const slider = document.querySelector("[data-slider]");
const brandIntro = document.querySelector(".brand-intro");

if (brandIntro) {
  window.addEventListener("load", () => {
    window.setTimeout(() => {
      brandIntro.classList.add("is-finished");
      brandIntro.addEventListener("transitionend", () => brandIntro.remove(), { once: true });
      window.setTimeout(() => brandIntro.remove(), 700);
    }, 1650);
  });
}

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 16);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

navToggle?.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Cerrar menu" : "Abrir menu");
});

navMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    navToggle?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Abrir menu");
  });
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const canAnimate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (parallaxTarget && canAnimate) {
  window.addEventListener(
    "scroll",
    () => {
      const offset = Math.min(window.scrollY * 0.08, 42);
      parallaxTarget.style.transform = `translate3d(0, ${offset}px, 0)`;
    },
    { passive: true }
  );
}

const openLightbox = (button) => {
  const src = button.dataset.lightbox;
  const alt = button.querySelector("img")?.alt || "Imagen de galeria";
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  lightboxClose.focus();
};

const closeLightbox = () => {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  document.body.style.overflow = "";
};

galleryButtons.forEach((button) => {
  button.addEventListener("click", () => openLightbox(button));
});

lightboxClose?.addEventListener("click", closeLightbox);

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox?.classList.contains("is-open")) {
    closeLightbox();
  }
});

if (slider) {
  const testimonials = [...slider.querySelectorAll(".testimonial")];
  const dotsWrap = slider.querySelector(".slider-dots");
  let activeIndex = 0;
  let intervalId;

  const showSlide = (index) => {
    activeIndex = (index + testimonials.length) % testimonials.length;
    testimonials.forEach((item, itemIndex) => {
      item.classList.toggle("active", itemIndex === activeIndex);
    });

    dotsWrap?.querySelectorAll("button").forEach((dot, dotIndex) => {
      dot.classList.toggle("active", dotIndex === activeIndex);
    });
  };

  const startSlider = () => {
    if (!canAnimate) return;
    intervalId = window.setInterval(() => showSlide(activeIndex + 1), 5200);
  };

  testimonials.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ver testimonio ${index + 1}`);
    dot.addEventListener("click", () => {
      window.clearInterval(intervalId);
      showSlide(index);
      startSlider();
    });
    dotsWrap?.appendChild(dot);
  });

  showSlide(0);
  startSlider();
}
