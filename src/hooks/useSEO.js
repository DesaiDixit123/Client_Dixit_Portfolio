import { useEffect } from "react";

const SITE_URL = "https://dixit.dnrcodex.in";
const DEFAULT_TITLE = "Dixit Desai | Full Stack & Flutter Mobile App Developer";
const DEFAULT_DESC =
  "Portfolio of Dixit Desai — Full Stack Web & Mobile App Developer in Ahmedabad specializing in MERN Stack, PHP Laravel, CodeIgniter, Python Django, Flutter, React Native, Custom Software, CRM, ERP & CMS.";

const setMetaTag = (selector, attr, value) => {
  if (!value) return;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    if (selector.includes("property=")) {
      el.setAttribute("property", selector.match(/property="([^"]+)"/)[1]);
    } else if (selector.includes("name=")) {
      el.setAttribute("name", selector.match(/name="([^"]+)"/)[1]);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

export default function useSEO({ title, description, canonicalPath = "/", noIndex = false, image } = {}) {
  useEffect(() => {
    const finalTitle = title || DEFAULT_TITLE;
    const finalDesc = description || DEFAULT_DESC;
    const canonicalUrl = `${SITE_URL}${canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`}`;

    document.title = finalTitle;
    setMetaTag('meta[name="description"]', "content", finalDesc);
    setMetaTag('meta[name="robots"]', "content", noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large");
    setMetaTag('meta[property="og:title"]', "content", finalTitle);
    setMetaTag('meta[property="og:description"]', "content", finalDesc);
    setMetaTag('meta[property="og:url"]', "content", canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', "content", finalTitle);
    setMetaTag('meta[name="twitter:description"]', "content", finalDesc);

    if (image) {
      setMetaTag('meta[property="og:image"]', "content", image);
      setMetaTag('meta[name="twitter:image"]', "content", image);
    }

    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", canonicalUrl);
  }, [title, description, canonicalPath, noIndex, image]);
}
