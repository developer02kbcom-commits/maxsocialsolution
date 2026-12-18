// Scroll-driven reveal animations, MediaCardGallery, CaptionTileGallery & Proposal Switcher
document.addEventListener("DOMContentLoaded", () => {
  const revealEls = document.querySelectorAll(".reveal-stagger, .reveal-tween");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  const navLinks = document.querySelectorAll(".localnav-link[data-nav]");
  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("localnav-link-current", link.dataset.nav === id);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));

  const slides = document.querySelectorAll("#proposal-gallery .media-slide");
  const dots = document.querySelectorAll("#proposal-gallery .dotnav-item");
  const prevBtn = document.getElementById("gallery-prev");
  const nextBtn = document.getElementById("gallery-next");
  const toggleBtn = document.getElementById("gallery-toggle");

  let currentSlide = 0;
  let isPlaying = true;
  let timer = null;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === currentSlide));
  }

  function startAutoplay() {
    stopAutoplay();
    timer = setInterval(() => showSlide(currentSlide + 1), 5000);
  }

  function stopAutoplay() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.index));
      if (isPlaying) startAutoplay();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide(currentSlide - 1);
      if (isPlaying) startAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showSlide(currentSlide + 1);
      if (isPlaying) startAutoplay();
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      isPlaying = !isPlaying;
      toggleBtn.innerHTML = isPlaying ? "<span>❚❚</span>" : "<span>▶</span>";
      if (isPlaying) startAutoplay();
      else stopAutoplay();
    });
  }

  startAutoplay();

  const carousel = document.getElementById("caption-carousel");
  const cPrev = document.getElementById("carousel-prev");
  const cNext = document.getElementById("carousel-next");

  if (carousel && cPrev && cNext) {
    cPrev.addEventListener("click", () => carousel.scrollBy({ left: -420, behavior: "smooth" }));
    cNext.addEventListener("click", () => carousel.scrollBy({ left: 420, behavior: "smooth" }));
  }

  const proposals = {
    tiktok: {
      tag: "TikTok Business Center • Verified",
      title: "TikTok Growth & Spark Ads Proposal",
      desc: "Designed for brands seeking rapid customer acquisition through native short-form video ads, creator whitelisting, and conversion-optimized landing pages.",
      list: [
        "TikTok Business Center & Ad Account verification alignment",
        "TikTok Pixel + Events API server-side conversion tracking",
        "Weekly 4-variant creative testing & hook performance breakdown",
        "Automated rules for CPA protection and scaling winners"
      ],
      timeline: "5–7 Business Days",
      reporting: "Weekly Live ROAS",
      kpi: "CPA & Blended ROAS"
    },
    google: {
      tag: "Google Ads MCC 424-222-9358 • Active",
      title: "Google Search & Performance Max Proposal",
      desc: "Built to capture high-intent search demand and scale shopping/lead volume under our verified Google Ads Manager Account.",
      list: [
        "MCC-managed campaign structure with exact-match intent sculpting",
        "Google Tag Manager + GA4 enhanced conversion tracking",
        "Continuous negative keyword pruning to eliminate wasted spend",
        "Policy-compliant ad extensions and landing page alignment"
      ],
      timeline: "4–6 Business Days",
      reporting: "Weekly Attribution",
      kpi: "Conversion Value / Cost"
    },
    meta: {
      tag: "Meta Business Suite • Full-Funnel",
      title: "Meta Ads & Retargeting Proposal",
      desc: "Structured prospecting and dynamic retargeting campaigns engineered to turn cold social traffic into repeat customers.",
      list: [
        "Meta Pixel + Conversions API deduplicated event tracking",
        "TOF broad testing paired with MOF/BOF dynamic retargeting",
        "Creative fatigue monitoring and bi-weekly ad refreshes",
        "Clear unit-economics reporting on MER and net profit"
      ],
      timeline: "5 Business Days",
      reporting: "Weekly ROAS & MER",
      kpi: "Return on Ad Spend"
    }
  };

  const tabs = document.querySelectorAll(".switcher-tab[data-platform]");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const data = proposals[tab.dataset.platform];
      if (!data) return;
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      document.getElementById("panel-tag").textContent = data.tag;
      document.getElementById("panel-title").textContent = data.title;
      document.getElementById("panel-desc").textContent = data.desc;
      document.getElementById("panel-timeline").textContent = data.timeline;
      document.getElementById("panel-reporting").textContent = data.reporting;
      document.getElementById("panel-kpi").textContent = data.kpi;
      const listEl = document.getElementById("panel-list");
      listEl.innerHTML = data.list.map((item) => "<li>" + item + "</li>").join("");
    });
  });

  const form = document.getElementById("proposal-form");
  const statusEl = document.getElementById("form-status");
  if (form && statusEl) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const subject = encodeURIComponent("Ad Proposal Request — " + fd.get("platform"));
      const body = encodeURIComponent(
        "Name: " + fd.get("name") + "\nEmail: " + fd.get("email") + "\nPlatform: " + fd.get("platform") + "\n\nDetails:\n" + fd.get("message")
      );
      statusEl.textContent = "Opening your email client to send the proposal request to mdziarul3939@gmail.com...";
      window.location.href = "mailto:mdziarul3939@gmail.com?subject=" + subject + "&body=" + body;
    });
  }

  document.querySelectorAll("[data-modal]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const modal = document.getElementById(trigger.dataset.modal);
      if (modal) modal.hidden = false;
    });
  });

  document.querySelectorAll(".legal-modal").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.classList.contains("modal-close")) {
        modal.hidden = true;
      }
    });
  });
});