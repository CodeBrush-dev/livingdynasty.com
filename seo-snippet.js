// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.livingdynasty.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.livingdynasty.com/","title_tag":"Assisted Living Oklahoma City | Living Dynasty","meta_description":"Premier assisted living in Oklahoma City with certified caregivers, personal suites, 24/7 senior care, medication management, dementia care assistance, activities and family support."},{"page_url":"https://www.livingdynasty.com/services-8","title_tag":"Personal Suites & 24 Hour Senior Care | Living Dynasty","meta_description":"Small-home assisted living with two caregivers to 5 residents, private suites, certified caregivers, medication management, recreational therapy, dementia-trained staff and veteran care in Oklahoma City."},{"page_url":"https://www.livingdynasty.com/our-team-1","title_tag":"Certified Caregivers & RN Team | Living Dynasty","meta_description":"Meet our certified caregivers, RN consultant and 24 hour on call nurse. Two caregivers to 5 residents ensure personalized elder care, dementia recognition training, and family caregiving support."},{"page_url":"https://www.livingdynasty.com/newsletter","title_tag":"News & Family Caregiving Support | Living Dynasty","meta_description":"Sign up for Living Dynasty news on elder care, family caregiving support, recreational therapy events, veteran benefits, and updates from our Oklahoma City assisted living home."},{"page_url":"https://www.livingdynasty.com/gallery","title_tag":"Gallery: Personal Suites Oklahoma City | Living Dynasty","meta_description":"Browse photos of our personal suites, en suite bathrooms, activities, and family events that highlight 24 hour senior care, recreational therapy, and private assisted living in Oklahoma City."},{"page_url":"https://www.livingdynasty.com/contact-5","title_tag":"Contact Assisted Living Oklahoma City | Living Dynasty","meta_description":"Contact Living Dynasty in Oklahoma City for tours, veteran care, respite, medication management, and 24 hour senior care. Open 24/7 — reach us at 405-242-3377."}],"keywords":["assisted living oklahoma city","elder care oklahoma city","certified caregivers oklahoma","dementia care assistance","personal suites oklahoma city","24 hour senior care","medication management oklahoma","recreational therapy oklahoma city","family caregiving support","veterans care oklahoma city","two caregivers to 5 residents","24 hour on call nurse","all assistance with activities of daily living"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "LIVING DYNASTY",
  "url": "https://www.livingdynasty.com/",
  "telephone": "+1-405-242-3377",
  "email": "brytnea@livingdynasty.com",
  "description": "Our mission is to live, love, & laugh with our residents while giving the highest level of care & respect they deserve 24 hours a day, 365 days a year in a premiere, quiet neighborhood with 5 bedroom suites in a single-family residence. Our clients can expect a 2 to 5 caregiver to resident ratio for assistance with all activities of daily living.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2901 Elmhurst Ave",
    "addressLocality": "Oklahoma City",
    "addressRegion": "OK",
    "postalCode": "73120",
    "addressCountry": "US"
  },
  "image": [
    "https://static.wixstatic.com/media/024765_57a60b355b51464b8416cd63977a51cbf000.jpg/v1/fill/w_980,h_584,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/024765_57a60b355b51464b8416cd63977a51cbf000.jpg",
    "https://static.wixstatic.com/media/024765_8d9d3d8805bc43c59c68613ccba8e3ec~mv2.jpg/v1/fill/w_482,h_260,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/024765_8d9d3d8805bc43c59c68613ccba8e3ec~mv2.jpg",
    "https://static.wixstatic.com/media/024765_22a7b74d105b4731ae963cd97a4fc04c%7Emv2.jpg/v1/fit/w_2500,h_1330,al_c/024765_22a7b74d105b4731ae963cd97a4fc04c%7Emv2.jpg"
  ],
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+1-405-242-3377",
      "contactType": "customer service",
      "email": "brytnea@livingdynasty.com"
    }
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
        "https://schema.org/Friday",
        "https://schema.org/Saturday",
        "https://schema.org/Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    }
  ],
  "areaServed": "Oklahoma City, OK",
  "founder": {
    "@type": "Person",
    "name": "Derek Jump"
  },
  "service": [
    {
      "@type": "Service",
      "name": "Assisted Living",
      "description": "Assistance with activities of daily living including hygiene, bathing, dressing, walking, eating, and medication management with a 2 to 5 caregiver to resident ratio."
    },
    {
      "@type": "Service",
      "name": "24-Hour Certified Staff & Medical Oversight",
      "description": "Certified caregivers including an RN consultant, LPNs, CNAs, medication aides, and an in-house physician consultant for 24/7 care."
    },
    {
      "@type": "Service",
      "name": "Medication Management & Pharmacist Consultation",
      "description": "24/7 pharmacy availability with certified medication aides and a pharmacist consultant who reviews medical records and medications."
    },
    {
      "@type": "Service",
      "name": "Private Rooms with En Suite Bathrooms",
      "description": "A maximum of five residents housed with private suites and en suite bathrooms to ensure privacy and dignity."
    },
    {
      "@type": "Service",
      "name": "Recreational & Wellness Therapy",
      "description": "Resident outings, music and art therapy, physical activity, games, library services, and weekly community partner interactions."
    },
    {
      "@type": "Service",
      "name": "Nutrition Services",
      "description": "Partnership with certified nutritionists to review and prepare appropriate diets and ensure hydration and nutrition."
    },
    {
      "@type": "Service",
      "name": "Working with Dementia & Mental Health",
      "description": "Staff training in dementia recognition and monitoring to identify behavior changes and collaborate with healthcare providers."
    },
    {
      "@type": "Service",
      "name": "Veteran Services",
      "description": "Veteran Service Officers available to assist veterans and spouses with filing claims for VA and survivor benefits."
    },
    {
      "@type": "Service",
      "name": "Respite Care",
      "description": "Short-term respite care options to provide relief for family caregivers."
    },
    {
      "@type": "Service",
      "name": "Hospice Care Collaboration",
      "description": "Welcoming hospice providers of the family's choice and collaborating with hospice professionals for resident care."
    },
    {
      "@type": "Service",
      "name": "Transportation",
      "description": "Partnerships with medical transportation agencies to escort residents safely when needed."
    },
    {
      "@type": "Service",
      "name": "Housekeeping & Linen Services",
      "description": "Weekly linen and housekeeping services to maintain a clean, comfortable environment."
    },
    {
      "@type": "Service",
      "name": "Safety & Emergency Preparedness",
      "description": "Security cameras, an in-home sprinkler system linked to fire department alerts, and monthly emergency and evacuation drills."
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
