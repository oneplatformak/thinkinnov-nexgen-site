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
  document.querySelectorAll("img[data-src]").forEach((image) => {
    if (image.closest("[data-hero-defer]")) return;
    lazyObserver.observe(image);
  });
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
  ".site-footer .footer-grid > div"
].join(",");

document.querySelectorAll(revealSelectors).forEach((node) => {
  node.setAttribute("data-reveal", "");
});

function setPanel(panel, open) {
  if (!panel) return;
  panel.inert = !open;
  panel.setAttribute("aria-hidden", String(!open));
}

function closeMore() {
  document.querySelectorAll(".more-item.is-open").forEach((node) => {
    node.classList.remove("is-open");
    node.querySelector(".more-toggle")?.setAttribute("aria-expanded", "false");
    setPanel(node.querySelector(".more-menu"), false);
  });
}

function setDrop(item, open) {
  if (!item) return;
  item.classList.toggle("is-open", open);
  item.querySelectorAll(".nav-chevron, .nav-parent").forEach((button) => {
    button.setAttribute("aria-expanded", String(open));
  });
  setPanel(item.querySelector(".nav-drop"), open);
}

function closeDrops(except) {
  document.querySelectorAll(".main-nav .nav-item.is-open").forEach((node) => {
    if (node !== except) setDrop(node, false);
  });
}

function drawerFocusable() {
  if (!drawer) return [];
  return [...drawer.querySelectorAll("a[href], button")].filter((el) => !el.closest("[hidden]"));
}

function setDrawer(open) {
  const wasOpen = document.body.classList.contains("drawer-open");
  document.body.classList.toggle("drawer-open", open);
  navToggle?.setAttribute("aria-expanded", String(open));
  drawer?.setAttribute("aria-hidden", String(!open));
  if (drawer) drawer.inert = !open;
  document.querySelector("main")?.toggleAttribute("inert", open);
  document.querySelector(".site-footer")?.toggleAttribute("inert", open);
  if (open) {
    closeSearch();
    closeMore();
    closeDrops();
    drawer?.querySelector(".drawer-close")?.focus();
  } else if (wasOpen) navToggle?.focus();
}

navToggle?.addEventListener("click", () => setDrawer(!document.body.classList.contains("drawer-open")));
closeDrawer?.addEventListener("click", () => setDrawer(false));
backdrop?.addEventListener("click", () => setDrawer(false));
drawer?.addEventListener("click", (event) => {
  if (event.target.closest("a")) setDrawer(false);
});
document.querySelectorAll(".drawer-subtoggle").forEach((button) => {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    if (panel) panel.hidden = !open;
  });
});
document.querySelectorAll(".drawer-label").forEach((label) => {
  label.addEventListener("click", () => label.parentElement?.querySelector(".drawer-subtoggle")?.click());
});

const desktopNav = window.matchMedia("(min-width: 1024px)");
document.querySelectorAll(".main-nav .nav-item").forEach((item) => {
  const button = item.querySelector(".nav-chevron, .nav-parent");
  const panel = item.querySelector(".nav-drop");
  if (!panel) return;
  setPanel(panel, false);
  item.addEventListener("mouseenter", () => {
    if (!desktopNav.matches || item.dataset.suppress === "1") return;
    closeDrops(item);
    closeMore();
    setDrop(item, true);
  });
  item.addEventListener("mouseleave", () => {
    item.dataset.suppress = "0";
    item.dataset.armed = "0";
    if (item.contains(document.activeElement)) return;
    setDrop(item, false);
  });
  button?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    // Hover opens the menu before this click. Keep that first click from closing it.
    if (item.classList.contains("is-open") && item.dataset.armed !== "1") {
      item.dataset.armed = "1";
      return;
    }
    const open = !item.classList.contains("is-open");
    closeDrops();
    closeMore();
    setDrop(item, open);
    item.dataset.armed = open ? "1" : "0";
    if (!open) item.dataset.suppress = "1";
  });
  button?.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    closeDrops();
    closeMore();
    setDrop(item, true);
    panel?.querySelector("a")?.focus();
  });
  panel?.addEventListener("keydown", (event) => {
    const links = [...panel.querySelectorAll("a")];
    const index = links.indexOf(document.activeElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = event.key === "ArrowDown" ? index + 1 : index - 1;
      links[(next + links.length) % links.length]?.focus();
    }
    if (event.key === "Home") { event.preventDefault(); links[0]?.focus(); }
    if (event.key === "End") { event.preventDefault(); links.at(-1)?.focus(); }
  });
});

document.querySelectorAll(".more-item").forEach((item) => {
  const button = item.querySelector(".more-toggle");
  const menu = item.querySelector(".more-menu");
  setPanel(menu, false);
  const setOpen = (open) => {
    item.classList.toggle("is-open", open);
    button?.setAttribute("aria-expanded", String(open));
    setPanel(menu, open);
    if (open) closeDrops();
  };
  button?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (item.classList.contains("is-open") && item.dataset.armed !== "1") {
      item.dataset.armed = "1";
      return;
    }
    const open = !item.classList.contains("is-open");
    setOpen(open);
    item.dataset.armed = open ? "1" : "0";
  });
  button?.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    setOpen(true);
    menu?.querySelector("a")?.focus();
  });
  item.addEventListener("mouseenter", () => {
    if (!desktopNav.matches) return;
    setOpen(true);
  });
  item.addEventListener("mouseleave", () => {
    item.dataset.armed = "0";
    if (item.contains(document.activeElement)) return;
    setOpen(false);
  });
  menu?.addEventListener("keydown", (event) => {
    const links = [...menu.querySelectorAll("a")];
    const index = links.indexOf(document.activeElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = event.key === "ArrowDown" ? index + 1 : index - 1;
      links[(next + links.length) % links.length]?.focus();
    }
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".more-item")) closeMore();
  if (!event.target.closest(".main-nav .nav-item")) closeDrops();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (document.body.classList.contains("search-open")) {
      closeSearch();
      return;
    }
    if (document.body.classList.contains("drawer-open")) {
      setDrawer(false);
      return;
    }
    const drop = document.activeElement?.closest?.(".main-nav .nav-item");
    const more = document.activeElement?.closest?.(".more-item");
    closeMore();
    closeDrops();
    drop?.querySelector(".nav-chevron")?.focus();
    more?.querySelector(".more-toggle")?.focus();
  }
  if (event.key === "Tab" && document.body.classList.contains("drawer-open") && drawer) {
    const focusable = drawerFocusable();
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

const heroSlider = document.querySelector(".hero-slider");
const heroSlides = [...document.querySelectorAll(".hero-slide")];
const heroDots = [...document.querySelectorAll(".hero-dots button")];
const heroPause = document.querySelector(".hero-pause");
const heroLive = document.getElementById("hero-live");
let heroIndex = 0;
let heroTimer = 0;
let heroUserPaused = false;
let heroHoverPaused = false;
function hydrateHeroPicture(picture) {
  if (!picture || picture.dataset.heroReady === "1") return;
  picture.dataset.heroReady = "1";
  picture.querySelectorAll("[data-srcset]").forEach((node) => {
    node.setAttribute("srcset", node.getAttribute("data-srcset"));
  });
  const image = picture.querySelector("img[data-src]");
  if (!image) return;
  if (image.dataset.srcset) image.srcset = image.dataset.srcset;
  image.src = image.dataset.src;
}
function showHeroSlide(index) {
  if (!heroSlides.length) return;
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  hydrateHeroPicture(heroSlides[heroIndex]?.querySelector("picture[data-hero-defer]"));
  const jp = window.getPreferredLanguage?.() === "jp";
  heroSlides.forEach((slide, itemIndex) => {
    const active = itemIndex === heroIndex;
    slide.classList.toggle("is-active", active);
    slide.setAttribute("aria-hidden", String(!active));
    slide.inert = !active;
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", jp ? `${heroSlides.length}枚中${itemIndex + 1}枚` : `${itemIndex + 1} of ${heroSlides.length}`);
  });
  heroSlider?.classList.toggle("is-light-slide", heroSlides[heroIndex]?.classList.contains("hero-icx"));
  heroDots.forEach((dot, itemIndex) => {
    const active = itemIndex === heroIndex;
    dot.classList.toggle("is-active", active);
    dot.setAttribute("aria-current", active ? "true" : "false");
  });
  if (heroLive) {
    const title = heroSlides[heroIndex]?.querySelector("h1")?.textContent?.replace(/\s+/g, " ").trim() || "";
    heroLive.textContent = title;
  }
}
function stopHero() {
  if (heroTimer) window.clearInterval(heroTimer);
  heroTimer = 0;
}
function startHero() {
  stopHero();
  if (prefersReduced || heroUserPaused || heroHoverPaused || heroSlides.length < 2) return;
  heroTimer = window.setInterval(() => showHeroSlide(heroIndex + 1), 3000);
}
heroDots.forEach((dot, index) => dot.addEventListener("click", () => showHeroSlide(index)));
function setPauseLabel(paused) {
  const label = paused ? "Play slides" : "Pause slides";
  heroPause.setAttribute("aria-pressed", String(paused));
  heroPause.setAttribute("data-orig-aria-label", label);
  heroPause.setAttribute("aria-label", label);
}
heroPause?.addEventListener("click", () => {
  heroUserPaused = heroPause.getAttribute("aria-pressed") !== "true";
  setPauseLabel(heroUserPaused);
  if (heroUserPaused) stopHero();
  else startHero();
  window.applyPreferredLanguage?.();
});
document.querySelector(".hero-prev")?.addEventListener("click", () => showHeroSlide(heroIndex - 1));
document.querySelector(".hero-next")?.addEventListener("click", () => showHeroSlide(heroIndex + 1));
heroSlider?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") { event.preventDefault(); showHeroSlide(heroIndex + 1); }
  else if (event.key === "ArrowLeft") { event.preventDefault(); showHeroSlide(heroIndex - 1); }
});
heroSlider?.addEventListener("mouseenter", () => { heroHoverPaused = true; stopHero(); });
heroSlider?.addEventListener("mouseleave", () => { heroHoverPaused = false; startHero(); });
heroSlider?.addEventListener("focusin", () => { heroHoverPaused = true; stopHero(); });
heroSlider?.addEventListener("focusout", (event) => {
  if (heroSlider.contains(event.relatedTarget)) return;
  heroHoverPaused = false;
  startHero();
});
let heroSwipeX = null;
heroSlider?.addEventListener("pointerdown", (event) => {
  if (event.target.closest("a, button")) return;
  heroSwipeX = event.clientX;
});
heroSlider?.addEventListener("pointerup", (event) => {
  if (heroSwipeX == null) return;
  const delta = event.clientX - heroSwipeX;
  heroSwipeX = null;
  if (Math.abs(delta) < 48) return;
  showHeroSlide(heroIndex + (delta < 0 ? 1 : -1));
});
heroSlider?.addEventListener("pointercancel", () => { heroSwipeX = null; });
if (drawer && !drawer.id) drawer.id = "mobile-drawer";
navToggle?.setAttribute("aria-controls", "mobile-drawer");
document.querySelectorAll(".more-toggle").forEach((button) => button.setAttribute("aria-haspopup", "menu"));
document.querySelectorAll(".quote-mark").forEach((node) => node.setAttribute("aria-hidden", "true"));
if (heroSlides.length) showHeroSlide(0);
requestAnimationFrame(() => heroSlider?.classList.add("is-live"));
window.addEventListener("load", () => {
  window.setTimeout(() => {
    document.querySelectorAll("picture[data-hero-defer]").forEach(hydrateHeroPicture);
  }, 9000);
}, { once: true });
startHero();

const badgeSlides = [...document.querySelectorAll(".badge-rotator-slide")];
const badgeRotator = document.querySelector(".badge-rotator");
let badgeIndex = 0;
let badgeTimer = 0;
let badgePaused = false;
function showBadge(index) {
  if (!badgeSlides.length) return;
  badgeIndex = (index + badgeSlides.length) % badgeSlides.length;
  badgeSlides.forEach((slide, itemIndex) => {
    const active = itemIndex === badgeIndex;
    slide.classList.toggle("is-active", active);
    slide.setAttribute("aria-hidden", String(!active));
  });
}
function stopBadges() {
  if (badgeTimer) window.clearInterval(badgeTimer);
  badgeTimer = 0;
}
function startBadges() {
  stopBadges();
  if (prefersReduced || badgePaused || badgeSlides.length < 2) return;
  badgeTimer = window.setInterval(() => showBadge(badgeIndex + 1), 5000);
}
badgeRotator?.addEventListener("mouseenter", () => { badgePaused = true; stopBadges(); });
badgeRotator?.addEventListener("mouseleave", () => { badgePaused = false; startBadges(); });
badgeRotator?.addEventListener("focusin", () => { badgePaused = true; stopBadges(); });
badgeRotator?.addEventListener("focusout", (event) => {
  if (badgeRotator.contains(event.relatedTarget)) return;
  badgePaused = false;
  startBadges();
});
if (prefersReduced) badgeRotator?.classList.add("is-static");
if (badgeSlides.length) showBadge(0);
startBadges();

const quoteCarousel = document.querySelector(".quote-carousel");
if (quoteCarousel) {
  const track = quoteCarousel.querySelector(".quote-track");
  const cards = [...track.children];
  const dots = quoteCarousel.querySelector(".quote-dots");
  const prev = quoteCarousel.querySelector(".quote-prev");
  const next = quoteCarousel.querySelector(".quote-next");
  let quoteIndex = 0;
  const perView = () => (window.innerWidth >= 900 ? 2 : 1);
  const labelFor = (index) => {
    const en = `Show testimonial ${index + 1}`;
    const jp = window.getPreferredLanguage?.() === "jp";
    return jp ? (window.jpText?.[en] || en) : en;
  };
  function renderQuotes() {
    const view = perView();
    const max = Math.max(0, cards.length - view);
    quoteIndex = Math.max(0, Math.min(quoteIndex, max));
    const width = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    track.style.transform = `translateX(${-quoteIndex * (width + gap)}px)`;
    dots.querySelectorAll("button").forEach((dot, index) => {
      const on = index === quoteIndex;
      dot.classList.toggle("is-active", on);
      dot.setAttribute("aria-current", on ? "true" : "false");
      dot.disabled = index > max;
      dot.hidden = index > max;
    });
    prev.disabled = quoteIndex === 0;
    next.disabled = quoteIndex === max;
  }
  function buildQuoteDots() {
    dots.innerHTML = "";
    cards.forEach((_, index) => {
      const button = document.createElement("button");
      button.type = "button";
      const en = `Show testimonial ${index + 1}`;
      button.setAttribute("data-orig-aria-label", en);
      button.setAttribute("aria-label", labelFor(index));
      button.addEventListener("click", () => {
        quoteIndex = index;
        renderQuotes();
      });
      dots.appendChild(button);
    });
  }
  prev.addEventListener("click", () => { quoteIndex -= 1; renderQuotes(); });
  next.addEventListener("click", () => { quoteIndex += 1; renderQuotes(); });
  quoteCarousel.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (event.target.closest("a, textarea, input")) return;
    event.preventDefault();
    quoteIndex += event.key === "ArrowRight" ? 1 : -1;
    renderQuotes();
  });
  window.addEventListener("resize", renderQuotes);
  window.addEventListener("load", renderQuotes);
  buildQuoteDots();
  renderQuotes();
  let quoteTimer = 0;
  let quotePaused = false;
  function stopQuotes() {
    if (quoteTimer) window.clearInterval(quoteTimer);
    quoteTimer = 0;
  }
  function startQuotes() {
    stopQuotes();
    if (prefersReduced || quotePaused || cards.length <= perView()) return;
    quoteTimer = window.setInterval(() => {
      const max = Math.max(0, cards.length - perView());
      quoteIndex = quoteIndex >= max ? 0 : quoteIndex + 1;
      renderQuotes();
    }, 5000);
  }
  quoteCarousel.addEventListener("mouseenter", () => { quotePaused = true; stopQuotes(); });
  quoteCarousel.addEventListener("mouseleave", () => { quotePaused = false; startQuotes(); });
  quoteCarousel.addEventListener("focusin", () => { quotePaused = true; stopQuotes(); });
  quoteCarousel.addEventListener("focusout", (event) => {
    if (quoteCarousel.contains(event.relatedTarget)) return;
    quotePaused = false;
    startQuotes();
  });
  startQuotes();
}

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

var searchOpener = null;

function stripSearchTags(value) {
  return String(value || "").replace(/<[^>]+>/g, " ");
}

function searchSlug(title) {
  return String(title || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function withLang(href) {
  if (/^(https?:|mailto:|tel:)/i.test(href)) return href;
  const lang = window.getPreferredLanguage?.() === "jp" ? "ja" : "en";
  const hashAt = href.indexOf("#");
  const hash = hashAt >= 0 ? href.slice(hashAt) : "";
  const before = hashAt >= 0 ? href.slice(0, hashAt) : href;
  let url;
  try { url = new URL(before || "index.html", location.href); } catch (error) { return href; }
  url.searchParams.set("lang", lang);
  const file = url.pathname.split("/").pop() || "index.html";
  return `${file}?${url.searchParams.toString()}${hash}`;
}

function buildSearchIndex() {
  const en = window.pageContentEn || {};
  const jp = window.pageContentJp || {};
  const items = [];
  const seen = new Set();
  const add = (title, titleJa, href, where, whereJa, extra) => {
    const clean = stripSearchTags(title).replace(/\s+/g, " ").trim();
    const cleanJa = stripSearchTags(titleJa).replace(/\s+/g, " ").trim() || clean;
    if (!clean || !href) return;
    const key = `${clean}|${href}`;
    if (seen.has(key)) return;
    seen.add(key);
    const hay = [clean, cleanJa, where, whereJa, extra].map(stripSearchTags).join(" ").toLowerCase();
    items.push({ title: clean, titleJa: cleanJa, href, where: where || "", whereJa: whereJa || where || "", hay });
  };
  [
    ["Home", "ホーム", "index.html", "ThinkInnov-NexGen"],
    ["Your partner for PLM and digital engineering in Japan.", "日本におけるPLMとデジタルエンジニアリングのパートナーです。", "index.html#about", ""],
    ["The future is co-created", "未来は共創でつくられる", "index.html#purpose", "Vision Mission"],
    ["Product Lifecycle Management", "製品ライフサイクル管理", "index.html#plm-lifecycle", "Idea Concept Design Simulation Manufacturing Service Continuous improvement"],
    ["PLM For Everyone", "誰でも使えるPLM", "page.html?page=plm", "startups enterprises premises cloud"],
    ["Why ThinkInnov-NexGen for PLM", "PLMにThinkInnov-NexGenを選ぶ理由", "index.html#why-plm", "Implementation Expertise Business Benefits Better Collaboration"],
    ["Services", "サービス", "index.html#services", "Pre-Implementation Implementation Post-Implementation"],
    ["Our Catalogue of Products", "製品カタログ", "index.html#products", "Designcenter NX Solid Edge Simcenter Capital Teamcenter Tecnomatix Mendix"],
    ["Explore our solutions", "ソリューションを見る", "page.html?page=solutions", ""],
    ["Our Key Customers", "主要顧客", "index.html#industries", ""],
    ["What Our Clients Say", "お客様の声", "index.html#testimonials", ""],
    ["Contact Us", "お問い合わせ", "index.html#contact", "Head Quarters Harumi"]
  ].forEach(([title, titleJa, href, extra]) => add(title, titleJa, href, "Home", "ホーム", extra));
  Object.keys(en).forEach((key) => {
    const page = en[key];
    const jpPage = jp[key] || {};
    if (key === "behind-the-brand") return;
    const href = `page.html?page=${key}`;
    add(page.title, jpPage.title, href, "Page", "ページ", page.intro);
    (page.sections || []).forEach((section, index) => {
      const jpSection = (jpPage.sections || [])[index] || {};
      const hash = section.id ? `#${section.id}` : "";
      const blob = [section.text, ...(section.paragraphs || []), ...((section.cards || []).flat()), ...((section.leaders || []).map((leader) => `${leader[1]} ${leader[2]}`)), ...((section.links || []).map((link) => link[0]))].join(" ");
      if (section.title) add(section.title, jpSection.title, `${href}${hash}`, page.title, jpPage.title || page.title, blob);
      (section.cards || []).forEach((card, cardIndex) => {
        const jpCard = (jpSection.cards || [])[cardIndex] || [];
        let cardHref = `${href}${hash}`;
        if (key === "products") cardHref = `page.html?page=products#${searchSlug(card[0])}`;
        else if (typeof card[2] === "string" && card[2]) cardHref = card[2];
        add(card[0], jpCard[0], cardHref, page.title, jpPage.title || page.title, card[1]);
      });
    });
  });
  return items;
}

const searchIndex = buildSearchIndex();

function fillSearchList(list, query) {
  if (!list) return;
  list.replaceChildren();
  const q = query.trim().toLowerCase();
  if (q.length < 2) return;
  const lang = window.getPreferredLanguage?.() === "jp" ? "jp" : "en";
  const hits = searchIndex.filter((item) => item.hay.includes(q)).sort((a, b) => {
    const titleHit = (item) => `${item.title} ${item.titleJa}`.toLowerCase().includes(q) ? 0 : 1;
    return titleHit(a) - titleHit(b);
  }).slice(0, 8);
  if (!hits.length) {
    const empty = document.createElement("li");
    empty.className = "search-empty";
    empty.textContent = lang === "jp" ? "該当するページはありません。" : "No matching pages.";
    list.append(empty);
    return;
  }
  hits.forEach((item) => {
    const li = document.createElement("li");
    const anchor = document.createElement("a");
    anchor.href = withLang(item.href);
    const name = document.createElement("span");
    name.textContent = lang === "jp" ? item.titleJa : item.title;
    anchor.append(name);
    const where = lang === "jp" ? item.whereJa : item.where;
    if (where && where !== name.textContent) {
      const note = document.createElement("small");
      note.textContent = where;
      anchor.append(note);
    }
    li.append(anchor);
    list.append(li);
  });
}

function closeSearch() {
  const overlay = document.getElementById("site-search");
  if (!overlay || overlay.hidden) return;
  overlay.hidden = true;
  document.body.classList.remove("search-open");
  document.querySelectorAll(".search-toggle").forEach((button) => button.setAttribute("aria-expanded", "false"));
  const returnTo = searchOpener;
  searchOpener = null;
  returnTo?.focus();
}

function openSearch(opener) {
  const overlay = document.getElementById("site-search");
  const input = document.getElementById("site-search-input");
  if (!overlay || !input) return;
  if (document.body.classList.contains("drawer-open")) setDrawer(false);
  closeMore();
  closeDrops();
  searchOpener = opener || document.activeElement;
  overlay.hidden = false;
  document.body.classList.add("search-open");
  document.querySelectorAll(".search-toggle").forEach((button) => button.setAttribute("aria-expanded", "true"));
  input.focus();
  fillSearchList(document.getElementById("search-results"), input.value);
}

document.querySelectorAll(".search-toggle, .search-open").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    openSearch(button);
  });
});
document.querySelector(".search-close")?.addEventListener("click", () => closeSearch());
document.getElementById("site-search")?.addEventListener("click", (event) => {
  if (event.target.id === "site-search") closeSearch();
});
document.querySelector(".search-form")?.addEventListener("submit", (event) => event.preventDefault());
document.getElementById("site-search-input")?.addEventListener("input", (event) => {
  fillSearchList(document.getElementById("search-results"), event.target.value);
});
const pageSearch = document.getElementById("page-search-input");
if (pageSearch) {
  const pageList = document.getElementById("page-search-results");
  const runPageSearch = () => fillSearchList(pageList, pageSearch.value);
  pageSearch.addEventListener("input", runPageSearch);
  pageSearch.form?.addEventListener("submit", (event) => {
    event.preventDefault();
    runPageSearch();
  });
  const preset = new URLSearchParams(location.search).get("q");
  if (preset) {
    pageSearch.value = preset;
    runPageSearch();
  }
}
document.querySelector(".drawer-search-input")?.addEventListener("input", (event) => {
  fillSearchList(document.querySelector(".drawer-search-results"), event.target.value);
});
document.getElementById("search-results")?.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeSearch();
});

const toTop = document.querySelector(".back-to-top");
function placeToTop() {
  if (!toTop) return;
  const scrolled = window.scrollY > 480;
  const footer = document.querySelector(".site-footer");
  const margin = 16;
  const height = toTop.offsetHeight || 48;
  let bottom = margin;
  let visible = scrolled;
  if (footer && scrolled) {
    const footerTop = footer.getBoundingClientRect().top;
    const restingTop = window.innerHeight - margin - height;
    if (footerTop < restingTop + margin) {
      const needed = window.innerHeight - footerTop + margin;
      const limit = window.innerHeight - height - margin;
      if (needed > limit) visible = false;
      else bottom = needed;
    }
  }
  toTop.hidden = !visible;
  if (visible) toTop.style.bottom = `calc(${Math.round(bottom)}px + env(safe-area-inset-bottom, 0px))`;
}
placeToTop();
window.addEventListener("scroll", placeToTop, { passive: true });
window.addEventListener("resize", placeToTop);
toTop?.addEventListener("click", () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
});
