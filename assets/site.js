const lazyObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const image = entry.target;
    const picture = image.closest("picture");
    const source = picture?.querySelector("source[data-srcset]");
    if (source) source.srcset = source.dataset.srcset;
    if (image.dataset.src) image.src = image.dataset.src;
    lazyObserver.unobserve(image);
  });
}, { rootMargin: "120px" });
window.addEventListener("load", () => {
  document.querySelectorAll("img[data-src]").forEach((image) => lazyObserver.observe(image));
});

const navToggle = document.querySelector(".nav-toggle");
const drawer = document.querySelector(".mobile-drawer");
const closeDrawer = document.querySelector(".drawer-close");
const backdrop = document.querySelector(".backdrop");
const header = document.querySelector(".site-header");
const revealSelectors = [
  ".hero [data-reveal]",
  ".section-head",
  ".media-frame",
  ".rich-text",
  ".card",
  ".gallery-item",
  ".leader-card",
  ".partnership-panel",
  ".testimonial-card",
  ".job-card",
  ".logo-marquee",
  ".contact-form",
  ".site-footer .footer-grid > div",
  ".footer-bottom"
].join(",");

document.querySelectorAll(revealSelectors).forEach((node) => {
  node.setAttribute("data-reveal", "");
});

function setDrawer(open) {
  const wasOpen = document.body.classList.contains("drawer-open");
  document.body.classList.toggle("drawer-open", open);
  navToggle?.setAttribute("aria-expanded", String(open));
  drawer?.setAttribute("aria-hidden", String(!open));
  if (drawer) drawer.inert = !open;
  document.querySelector("main")?.toggleAttribute("inert", open);
  document.querySelector(".site-footer")?.toggleAttribute("inert", open);
  if (open) drawer?.querySelector(".drawer-close")?.focus();
  else if (wasOpen) navToggle?.focus();
}

navToggle?.addEventListener("click", () => setDrawer(!document.body.classList.contains("drawer-open")));
closeDrawer?.addEventListener("click", () => setDrawer(false));
backdrop?.addEventListener("click", () => setDrawer(false));
document.querySelectorAll(".drawer-links a").forEach((link) => {
  link.addEventListener("click", () => setDrawer(false));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setDrawer(false);
    document.querySelectorAll(".more-item.is-open").forEach((node) => {
      node.classList.remove("is-open");
      node.querySelector(".more-toggle")?.setAttribute("aria-expanded", "false");
    });
  }
  if (event.key === "Tab" && document.body.classList.contains("drawer-open") && drawer) {
    const focusable = [...drawer.querySelectorAll("a[href], button")];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

document.querySelectorAll(".more-toggle").forEach((button) => {
  const item = button.closest(".more-item");
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const open = !item.classList.contains("is-open");
    document.querySelectorAll(".more-item.is-open").forEach((node) => {
      node.classList.remove("is-open");
      node.querySelector(".more-toggle")?.setAttribute("aria-expanded", "false");
    });
    item.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
  });
});
document.addEventListener("click", (event) => {
  if (event.target.closest(".more-item")) return;
  document.querySelectorAll(".more-item.is-open").forEach((node) => {
    node.classList.remove("is-open");
    node.querySelector(".more-toggle")?.setAttribute("aria-expanded", "false");
  });
});

const markHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 18);
markHeader();
window.addEventListener("scroll", markHeader, { passive: true });

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReduced) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  document.querySelectorAll("[data-reveal]").forEach((node, index) => {
    node.style.setProperty("--reveal-delay", `${Math.min(index % 5, 4) * 55}ms`);
    observer.observe(node);
  });

  document.querySelectorAll("[data-count]").forEach((node) => {
    const target = Number(node.dataset.count);
    const suffix = node.dataset.suffix || "";
    let started = false;
    const counterObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      const start = performance.now();
      const duration = 1200;
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        node.textContent = `${Math.floor(target * (1 - Math.pow(1 - progress, 3)))}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.disconnect();
    }, { threshold: 0.4 });
    counterObserver.observe(node);
  });
} else {
  document.querySelectorAll("[data-reveal]").forEach((node) => node.classList.add("is-visible"));
}

document.querySelectorAll(".magnetic").forEach((button) => {
  button.addEventListener("mousemove", (event) => {
    if (prefersReduced) return;
    const rect = button.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
    button.style.transform = `translate(${x}px, ${y}px)`;
  });
  button.addEventListener("mouseleave", () => {
    button.style.transform = "";
  });
});

document.querySelectorAll(".customer-logo img").forEach((image) => {
  image.addEventListener("error", () => {
    image.hidden = true;
    image.nextElementSibling.hidden = false;
  });
});

const heroSlides = [...document.querySelectorAll(".hero-slide")];
const heroDots = [...document.querySelectorAll(".hero-dots button")];
const heroPause = document.querySelector(".hero-pause");
let heroIndex = 0;
let heroTimer = 0;
function showHeroSlide(index) {
  if (!heroSlides.length) return;
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, itemIndex) => {
    const active = itemIndex === heroIndex;
    slide.classList.toggle("is-active", active);
    slide.setAttribute("aria-hidden", String(!active));
    slide.inert = !active;
  });
  heroDots.forEach((dot, itemIndex) => {
    const active = itemIndex === heroIndex;
    dot.classList.toggle("is-active", active);
    dot.setAttribute("aria-current", active ? "true" : "false");
  });
}
function stopHero() {
  if (heroTimer) window.clearInterval(heroTimer);
  heroTimer = 0;
}
function startHero() {
  stopHero();
  if (prefersReduced || heroSlides.length < 2 || heroPause?.getAttribute("aria-pressed") === "true") return;
  heroTimer = window.setInterval(() => showHeroSlide(heroIndex + 1), 5600);
}
heroDots.forEach((dot, index) => dot.addEventListener("click", () => showHeroSlide(index)));
function setPauseLabel(paused) {
  const label = paused ? "Play slides" : "Pause slides";
  heroPause.setAttribute("aria-pressed", String(paused));
  heroPause.setAttribute("data-orig-aria-label", label);
  heroPause.setAttribute("aria-label", label);
}
heroPause?.addEventListener("click", () => {
  const paused = heroPause.getAttribute("aria-pressed") === "true";
  setPauseLabel(!paused);
  if (paused) startHero();
  else stopHero();
  window.applyPreferredLanguage?.();
});
document.querySelector(".hero-slider")?.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  event.preventDefault();
  showHeroSlide(heroIndex + (event.key === "ArrowRight" ? 1 : -1));
});
if (drawer && !drawer.id) drawer.id = "mobile-drawer";
navToggle?.setAttribute("aria-controls", "mobile-drawer");
document.querySelectorAll(".more-toggle").forEach((button) => button.setAttribute("aria-haspopup", "menu"));
document.querySelectorAll(".quote-mark").forEach((node) => node.setAttribute("aria-hidden", "true"));
if (heroSlides.length) showHeroSlide(0);
startHero();

document.querySelectorAll("[data-motion]").forEach((button) => {
  const target = document.querySelector(button.dataset.motion);
  button.addEventListener("click", () => {
    const paused = button.getAttribute("aria-pressed") === "true";
    const label = paused ? "Pause motion" : "Play motion";
    button.setAttribute("aria-pressed", String(!paused));
    button.setAttribute("data-orig-aria-label", label);
    button.setAttribute("aria-label", label);
    target?.classList.toggle("is-paused", !paused);
    window.applyPreferredLanguage?.();
  });
});

document.querySelectorAll('a[target="_blank"]').forEach((anchor) => {
  if (anchor.querySelector(".new-tab")) return;
  const note = document.createElement("span");
  note.className = "visually-hidden new-tab";
  note.textContent = "opens in a new tab";
  anchor.appendChild(note);
});
document.querySelectorAll(".footer-social a[href='#']").forEach((anchor) => {
  anchor.addEventListener("click", (event) => event.preventDefault());
  if (!anchor.querySelector(".placeholder-note")) {
    const note = document.createElement("span");
    note.className = "visually-hidden placeholder-note";
    note.textContent = "Official URL is not published yet.";
    anchor.appendChild(note);
  }
});

document.querySelectorAll("input[placeholder]:not([aria-label]), textarea[placeholder]:not([aria-label])").forEach((field) => {
  if (field.closest("label")) return;
  field.setAttribute("aria-label", field.getAttribute("placeholder").replace(/\s*\*$/, ""));
});

document.querySelectorAll("img[src]").forEach((image) => {
  const src = image.getAttribute("src") || "";
  if (!/\.(png|jpe?g)$/i.test(src) || image.parentElement?.tagName === "PICTURE") return;
  const fallback = image.nextElementSibling;
  if (fallback && fallback.tagName === "B") {
    image.removeAttribute("onerror");
    image.addEventListener("error", () => {
      image.hidden = true;
      fallback.hidden = false;
    });
  }
  const picture = document.createElement("picture");
  const source = document.createElement("source");
  source.type = "image/webp";
  source.srcset = src.replace(/\.(png|jpe?g)$/i, ".webp");
  image.parentNode.insertBefore(picture, image);
  picture.appendChild(source);
  picture.appendChild(image);
});

const galleryButtons = [...document.querySelectorAll("[data-gallery-index]")];
if (galleryButtons.length) {
  const galleryItems = galleryButtons.map((button) => {
    const image = button.querySelector("img");
    const source = image?.closest("picture")?.querySelector("source");
    return {
      src: source?.dataset.srcset || image?.dataset.src || image?.getAttribute("src") || "",
      alt: image?.getAttribute("alt") || "Gallery image"
    };
  });
  let activeGalleryIndex = 0;
  let lastGalleryTrigger = null;

  const lightbox = document.createElement("div");
  lightbox.className = "gallery-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Gallery image viewer");
  lightbox.innerHTML = `
    <div class="gallery-lightbox-top">
      <p class="gallery-lightbox-title">Gallery Media</p>
      <button class="gallery-lightbox-close" type="button" aria-label="Close gallery">x</button>
    </div>
    <div class="gallery-lightbox-stage">
      <button class="gallery-lightbox-nav prev" type="button" aria-label="Previous image">&lsaquo;</button>
      <img src="" alt="">
      <button class="gallery-lightbox-nav next" type="button" aria-label="Next image">&rsaquo;</button>
    </div>
    <div class="gallery-lightbox-bottom">
      <span class="gallery-lightbox-count"></span>
      <div class="gallery-lightbox-thumbs" aria-label="Gallery thumbnails"></div>
    </div>
  `;
  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector(".gallery-lightbox-stage img");
  const lightboxCount = lightbox.querySelector(".gallery-lightbox-count");
  const thumbs = lightbox.querySelector(".gallery-lightbox-thumbs");

  thumbs.innerHTML = galleryItems.map((item, index) => `<button type="button" data-lightbox-thumb="${index}" aria-label="Show image ${index + 1}"><img src="${item.src}" alt=""></button>`).join("");

  function renderLightbox(index) {
    activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeGalleryIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCount.textContent = `${activeGalleryIndex + 1} / ${galleryItems.length}`;
    thumbs.querySelectorAll("button").forEach((button, itemIndex) => {
      button.classList.toggle("is-active", itemIndex === activeGalleryIndex);
    });
    thumbs.querySelector(".is-active")?.scrollIntoView({ block: "nearest", inline: "center" });
  }

  function openLightbox(index, trigger) {
    lastGalleryTrigger = trigger;
    renderLightbox(index);
    lightbox.classList.add("is-open");
    document.body.classList.add("gallery-open");
    lightbox.querySelector(".gallery-lightbox-close")?.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    document.body.classList.remove("gallery-open");
    lastGalleryTrigger?.focus();
  }

  galleryButtons.forEach((button, index) => {
    button.addEventListener("click", () => openLightbox(index, button));
  });

  lightbox.querySelector(".gallery-lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox.querySelector(".gallery-lightbox-nav.prev")?.addEventListener("click", () => renderLightbox(activeGalleryIndex - 1));
  lightbox.querySelector(".gallery-lightbox-nav.next")?.addEventListener("click", () => renderLightbox(activeGalleryIndex + 1));
  thumbs.querySelectorAll("[data-lightbox-thumb]").forEach((button) => {
    button.addEventListener("click", () => renderLightbox(Number(button.dataset.lightboxThumb)));
  });
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") renderLightbox(activeGalleryIndex - 1);
    if (event.key === "ArrowRight") renderLightbox(activeGalleryIndex + 1);
  });
}
