(function () {
  const config = window.SITE_CONFIG;
  const strings = window.I18N;
  const $ = (sel) => document.querySelector(sel);

  // localStorage can be blocked (private browsing, some embedded browsers) — never let that break the page.
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
  };
  let lang = store.get("lang") ||
    ((navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en");
  let artworks = [];
  let current = null; // artwork shown in the detail dialog
  let loadFailed = false;

  const t = (key) => strings[lang][key] || strings.en[key] || key;
  // Bilingual fields may be {en, es} objects or plain strings.
  const pick = (value) =>
    value && typeof value === "object" ? value[lang] || value.en || "" : value || "";
  const formatPrice = (n) =>
    typeof n === "number"
      ? new Intl.NumberFormat(lang === "es" ? "es-US" : "en-US", {
          style: "currency", currency: config.currency || "USD", maximumFractionDigits: 0,
        }).format(n)
      : "";

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll(".lang-toggle button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    $("#detail-close").setAttribute("aria-label", t("close"));
    renderGrid();
    if (current && $("#detail").open) fillDetail(current);
  }

  const priceText = (art) => formatPrice(art.price) || t("priceOnRequest");

  function makeCard(art) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    const title = pick(art.title);
    const status = art.status || "available";
    card.innerHTML = `
      <div class="card-img">
        <img loading="lazy" alt="">
        ${status !== "available" ? `<span class="badge ${status}"></span>` : ""}
      </div>
      <div class="card-body">
        <p class="card-title"></p>
        <p class="card-price"></p>
      </div>`;
    const img = card.querySelector("img");
    img.src = art.image;
    img.alt = title;
    card.querySelector(".card-title").textContent = title;
    card.querySelector(".card-price").textContent = status === "sold" ? t("sold") : priceText(art);
    const badge = card.querySelector(".badge");
    if (badge) badge.textContent = t(status);
    card.addEventListener("click", () => openDetail(art));
    return card;
  }

  // Available and commission pieces go in the main grid; sold pieces in their own section below.
  function renderGrid() {
    const grid = $("#grid");
    const soldGrid = $("#sold-grid");
    grid.innerHTML = "";
    soldGrid.innerHTML = "";
    const forSale = artworks.filter((a) => a.status !== "sold");
    const sold = artworks.filter((a) => a.status === "sold");
    if (loadFailed || forSale.length === 0) {
      const p = document.createElement("p");
      p.className = "empty";
      p.textContent = t(loadFailed ? "loadError" : "emptyGallery");
      grid.appendChild(p);
    }
    forSale.forEach((art) => grid.appendChild(makeCard(art)));
    sold.forEach((art) => soldGrid.appendChild(makeCard(art)));
    $("#sold").classList.toggle("hidden", sold.length === 0);
  }

  function fillDetail(art) {
    const status = art.status || "available";
    $("#detail-img").src = art.image;
    $("#detail-img").alt = pick(art.title);
    $("#detail-title").textContent = pick(art.title);
    $("#detail-meta").textContent = [pick(art.medium), art.size].filter(Boolean).join(" · ");
    $("#detail-price").textContent =
      status === "sold" ? t("sold") : [priceText(art), status === "commission" ? t("commission") : ""].filter(Boolean).join(" · ");
    $("#detail-desc").textContent = pick(art.description);
    $("#detail-ask").classList.toggle("hidden", status === "sold");
  }

  function openDetail(art) {
    current = art;
    fillDetail(art);
    $("#detail").showModal();
  }

  function askAbout() {
    const title = pick(current.title);
    $("#form-artwork").value = title;
    const msg = $("#form-message");
    if (!msg.value.trim()) msg.value = t("inquiryMessage").replace("{title}", title);
    $("#detail").close();
    $("#contact").scrollIntoView();
    $("#contact-form input[name=name]").focus({ preventScroll: true });
  }

  async function submitForm(e) {
    e.preventDefault();
    const form = e.target;
    const status = $("#form-status");
    const data = new FormData(form);
    status.className = "form-status";

    // No Formspree yet: open the visitor's email app instead.
    if (!config.formspreeId) {
      const subject = data.get("artwork") ? `${config.siteName}: ${data.get("artwork")}` : config.siteName;
      const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
      window.location.href = `mailto:${config.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    const button = form.querySelector("button[type=submit]");
    button.disabled = true;
    button.textContent = t("formSending");
    try {
      const res = await fetch(`https://formspree.io/f/${config.formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.textContent = t("formThanks");
      status.classList.add("ok");
    } catch {
      status.textContent = `${t("formError")} ${config.contactEmail}`;
      status.classList.add("err");
    } finally {
      button.disabled = false;
      button.textContent = t("formSend");
    }
  }

  // Wire up
  $("#zelle").textContent = config.zelle;
  document.querySelectorAll(".instagram-link").forEach((a) => {
    if (!config.instagram) { a.parentElement.classList.add("hidden"); return; }
    a.href = `https://www.instagram.com/${config.instagram}/`;
    a.querySelector("span").textContent = `@${config.instagram}`;
    a.setAttribute("aria-label", `Instagram @${config.instagram}`);
  });
  document.querySelectorAll(".lang-toggle button").forEach((b) =>
    b.addEventListener("click", () => {
      lang = b.dataset.lang;
      store.set("lang", lang);
      applyLanguage();
    })
  );
  $("#detail-close").addEventListener("click", () => $("#detail").close());
  $("#detail").addEventListener("click", (e) => { if (e.target.id === "detail") $("#detail").close(); });
  $("#detail-ask").addEventListener("click", askAbout);
  $("#contact-form").addEventListener("submit", submitForm);

  if (Array.isArray(window.ARTWORKS)) {
    artworks = window.ARTWORKS;
  } else {
    // Usually means a typo in artworks.js (e.g. a missing comma) — see the browser console.
    console.error("artworks.js did not load or has an error");
    loadFailed = true;
  }
  applyLanguage();
})();
