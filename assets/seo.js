window.SITE_ORIGIN = "https://oneplatformak.github.io/thinkinnov-nexgen-site";

(function publishOrganization() {
  if (document.querySelector('script[data-schema="org"]')) return;
  const data = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: "ThinkInnov Solution NEXGEN Technology KK",
    alternateName: ["ThinkInnov Solution NEXGEN Technology", "ThinkInnov Solution NEXGEN Technology (KK)", "TNJ"],
    url: "https://thinkinnovnexgen.co.jp/",
    image: `${window.SITE_ORIGIN}/assets/og-cover.jpg`,
    logo: `${window.SITE_ORIGIN}/assets/thinkinnov-nexgen-logo.svg`,
    email: "info@thinkinnovnexgen.com",
    telephone: "+81-3-3525-8197",
    description: "Backed by ThinkInnov Solution Technologies' 11+ years and NEXGEN's 12+ years of expertise. ThinkInnov Solution NEXGEN Technology is their Japan joint venture and a Siemens Expert Partner - PLM for Product Lifecycle Management.",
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
  const ensureLink = (rel, hreflang) => {
    const selector = hreflang
      ? `link[rel="${rel}"][hreflang="${hreflang}"]`
      : `link[rel="${rel}"]:not([hreflang])`;
    let node = document.querySelector(selector);
    if (!node) {
      node = document.createElement("link");
      node.rel = rel;
      if (hreflang) node.hreflang = hreflang;
      document.head.appendChild(node);
    }
    return node;
  };
  const ensureMeta = (property) => {
    let node = document.querySelector(`meta[property="${property}"]`);
    if (!node) {
      node = document.createElement("meta");
      node.setAttribute("property", property);
      document.head.appendChild(node);
    }
    return node;
  };
  ensureLink("canonical").href = url.href;
  ensureMeta("og:title").setAttribute("content", title || "");
  ensureMeta("og:description").setAttribute("content", description || "");
  ensureMeta("og:url").setAttribute("content", url.href);
  ensureMeta("og:locale").setAttribute("content", lang === "ja" ? "ja_JP" : "en");
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (twitterTitle && title) twitterTitle.setAttribute("content", title);
  if (twitterDescription && description) twitterDescription.setAttribute("content", description);
  ensureLink("alternate", "en").href = en.href;
  ensureLink("alternate", "ja").href = ja.href;
  ensureLink("alternate", "x-default").href = neutral.href;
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
