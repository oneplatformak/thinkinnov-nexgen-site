window.SITE_ORIGIN = "https://oneplatformak.github.io/thinkinnov-nexgen-site";

(function publishOrganization() {
  if (document.querySelector('script[data-schema="org"]')) return;
  const data = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: "ThinkInnov Solution NEXGEN Technology KK",
    alternateName: ["ThinkInnov-NexGen", "ThinkInnov-NexGen (KK)", "TNJ"],
    url: "https://www.thinkinnovnexgen.co.jp/",
    image: `${window.SITE_ORIGIN}/assets/og-cover.jpg`,
    logo: `${window.SITE_ORIGIN}/assets/thinkinnov-nexgen-logo.svg`,
    email: "info@thinkinnovnexgen.com",
    telephone: "+81-3-3525-8197",
    foundingDate: "2026",
    description: "ThinkInnov Solution NEXGEN Technology KK (ThinkInnov-NexGen) was established in 2026 as the Japan joint venture of ThinkInnov Solution Technologies Pvt. Ltd. and NEX-GEN Corporation. Siemens Expert Partner for Product Lifecycle Management.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "15F, Harumi Prime Square, 2-1-40 Harumi",
      addressLocality: "Chuo-ku",
      addressRegion: "Tokyo",
      postalCode: "104-0053",
      addressCountry: "JP"
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+81-3-3525-8197",
      email: "info@thinkinnovnexgen.com",
      contactType: "customer service",
      areaServed: "JP",
      availableLanguage: ["Japanese", "English"]
    }
  };
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.dataset.schema = "org";
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
})();

window.setPageMeta = function setPageMeta({ title, description, path, query }) {
  const lang = document.documentElement.lang === "ja" ? "ja" : "en";
  const url = new URL(window.SITE_ORIGIN + path);
  Object.entries(query || {}).forEach(([key, value]) => url.searchParams.set(key, value));
  const en = new URL(url);
  const ja = new URL(url);
  const neutral = new URL(url);
  en.searchParams.set("lang", "en");
  ja.searchParams.set("lang", "ja");
  neutral.searchParams.delete("lang");
  url.searchParams.set("lang", lang);
  if (title) document.title = title;
  const described = document.querySelector('meta[name="description"]');
  if (described && description) described.setAttribute("content", description);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute("href", url.href);
  const assign = (selector, attr, value) => {
    const node = document.querySelector(selector);
    if (node && value) node.setAttribute(attr, value);
  };
  assign('meta[property="og:title"]', "content", title);
  assign('meta[property="og:description"]', "content", description);
  assign('meta[property="og:url"]', "content", url.href);
  assign('meta[property="og:locale"]', "content", lang === "ja" ? "ja_JP" : "en");
  assign('meta[name="twitter:title"]', "content", title);
  assign('meta[name="twitter:description"]', "content", description);
  document.querySelectorAll('link[rel="alternate"]').forEach((link) => {
    const code = link.getAttribute("hreflang");
    if (code === "en") link.href = en.href;
    if (code === "ja") link.href = ja.href;
    if (code === "x-default") link.href = neutral.href;
  });
};

window.refreshPageMeta = function refreshPageMeta() {
  const meta = document.body;
  if (!meta || !meta.dataset.titleEn) return;
  const ja = document.documentElement.lang === "ja";
  let query = {};
  if (meta.dataset.query) {
    try { query = JSON.parse(meta.dataset.query); } catch (error) { query = {}; }
  }
  window.setPageMeta({
    title: ja ? meta.dataset.titleJa || meta.dataset.titleEn : meta.dataset.titleEn,
    description: ja ? meta.dataset.descriptionJa || meta.dataset.descriptionEn : meta.dataset.descriptionEn,
    path: meta.dataset.path || "/",
    query
  });
};
