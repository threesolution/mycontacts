(function () {
  "use strict";

  const data = window.PROFILE_DATA;
  if (!data) return;

  let currentLang = "tc";
  let toastTimer = null;

  /* ---------- 繁體轉簡體輔助 ---------- */
  function toSimplified(text) {
    if (!text) return "";
    let out = String(text);
    if (Array.isArray(window.T2S_PHRASES)) {
      for (const [tc, sc] of window.T2S_PHRASES) {
        if (out.includes(tc)) out = out.split(tc).join(sc);
      }
    }
    if (window.T2S_MAP) {
      let mapped = "";
      for (const ch of out) mapped += window.T2S_MAP[ch] || ch;
      out = mapped;
    }
    return out;
  }

  function t(text) {
    return currentLang === "sc" ? toSimplified(text) : text;
  }

  /* ---------- Toast 提示 ---------- */
  const toastEl = document.getElementById("toast");
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = t(msg);
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  /* ---------- 複製文字 ---------- */
  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg || "已複製到剪貼簿");
    } catch {
      showToast("複製失敗，請長按手動複製");
    }
  }

  /* ---------- 內建圖示 SVG ---------- */
  const ICONS = {
    phone: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    wechat: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM14 11a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/><path d="M21 15c0 2.76-2.91 5-6.5 5-.73 0-1.43-.09-2.09-.26L9 21l.83-2.49C8.08 17.6 7 16.37 7 15c0-2.76 2.91-5 6.5-5S21 12.24 21 15z"/><path d="M16.5 10c-.3-3.36-3.44-6-7.25-6C5.25 4 2 6.69 2 10c0 1.66.81 3.16 2.13 4.24L3.2 17l3.28-1.15"/></svg>`,
    line: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5c0 4.42-4.03 8-9 8a10.4 10.4 0 0 1-3.38-.56L4 21l1.28-3.41A7.63 7.63 0 0 1 3 11.5c0-4.42 4.03-8 9-8s9 3.58 9 8z"/><path d="M8.5 10.5h7M8.5 13.5h4.5"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    map: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    threads: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 11.5c0 2.5-1.5 4-3.5 4s-3.5-1.2-3.5-3.2c0-1.8 1.3-3 3.2-3 1.7 0 2.8.9 2.8 2.2 0 1.4-1 2.2-2.3 2.2-1 0-1.7-.5-1.7-1.4"/></svg>`,
    xiaohongshu: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="9" y1="8" x2="16" y2="8"/><line x1="9" y1="12" x2="14" y2="12"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="none"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    vocus: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    bilibili: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="m8 3 3 3M16 3l-3 3"/><line x1="9" y1="11" x2="9" y2="14"/><line x1="15" y1="11" x2="15" y2="14"/></svg>`,
    wechat_oa: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 7h8M10 11h8M10 15h5"/></svg>`,
    wechat_channels: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="currentColor" stroke="none"/></svg>`,
    douyin: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    tiktok: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>`
  };

  /* ---------- 取得目前網址（供分享與 QR Code） ---------- */
  function getShareUrl() {
    if (window.location.protocol.startsWith("http") && !window.location.hostname.includes("localhost") && window.location.hostname !== "127.0.0.1") {
      return window.location.href;
    }
    return data.meta.publicUrl;
  }

  /* ---------- 生成並下載標準 vCard 3.0 (.vcf) ---------- */
  function escapeVcf(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  }

  function downloadVCard() {
    const id = data.identity;
    const c = data.contact;
    const shareUrl = getShareUrl();

    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `N:${escapeVcf(id.nameZh)};${escapeVcf(id.nameEn)};;;`,
      `FN:${escapeVcf(id.nameZh)} ${escapeVcf(id.nameEn)}`,
      `ORG:${escapeVcf(id.brandTitle)}`,
      `TITLE:${escapeVcf(id.role)}`,
      c.phone ? `TEL;TYPE=CELL,VOICE:${c.phone.replace(/\s+/g, "")}` : "",
      c.email ? `EMAIL;TYPE=INTERNET,PREF:${c.email}` : "",
      `URL:${shareUrl}`,
      `ADR;TYPE=WORK:;;${escapeVcf(id.location)};;;;`,
      `NOTE:${escapeVcf(`WeChat: ${c.wechatId} | LINE: ${c.lineId} | 澳門占星協會／澳門塔羅協會會長 | 著有《西洋占星擇日全書》與《澳門雷諾曼》`)}`,
      "END:VCARD"
    ].filter(Boolean);

    const vcfString = lines.join("\r\n");
    const blob = new Blob([vcfString], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "William_Leung_mycontacts.vcf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast("已產生聯絡人名片檔（.vcf）");
  }

  /* ---------- 渲染頁面所有區塊 ---------- */
  function renderProfile() {
    const id = data.identity;
    const c = data.contact;

    // 1. Cover & Avatar
    const heroBanner = document.getElementById("heroBanner");
    if (data.meta.coverUrl) {
      heroBanner.classList.add("has-custom-cover");
      heroBanner.style.backgroundImage = `url("${data.meta.coverUrl}")`;
    }

    const avatarWrap = document.getElementById("avatarWrap");
    if (data.meta.avatarUrl) {
      avatarWrap.innerHTML = `<img src="${data.meta.avatarUrl}" alt="${t(id.nameZh)}" />`;
    } else {
      document.getElementById("avatarInitials").textContent = id.initials;
    }

    document.getElementById("heroName").innerHTML = `${t(id.nameZh)}<span class="hero-name-en">${id.nameEn}</span>`;
    document.getElementById("heroRole").textContent = t(id.role);
    document.getElementById("heroOrg").textContent = t(id.organization);
    document.getElementById("heroTagline").textContent = t(id.tagline);
    document.getElementById("brandTitle").textContent = t(id.brandTitle);
    document.getElementById("brandEn").textContent = id.brandEn;

    // 2. Primary secondary button (Phone if set, else LINE)
    const primaryContactBtn = document.getElementById("primaryContactBtn");
    const primaryContactLabel = document.getElementById("primaryContactLabel");
    if (c.phone) {
      primaryContactBtn.href = `tel:${c.phone.replace(/\s+/g, "")}`;
      primaryContactBtn.removeAttribute("target");
      primaryContactLabel.textContent = t("一鍵撥號");
    } else {
      primaryContactBtn.href = c.lineUrl;
      primaryContactLabel.textContent = t("加 LINE");
    }

    const wechatModalId = document.getElementById("wechatModalId");
    if (wechatModalId) wechatModalId.textContent = c.wechatId;

    // 2.5 Consultation Guide
    const consultSection = document.getElementById("consultSection");
    if (consultSection && data.consultations) {
      const con = data.consultations;
      const cardsHtml = con.items
        .map(
          (item) => `
          <div class="consult-card">
            <span class="consult-badge">${t(item.badge)}</span>
            <h3 class="consult-title">${t(item.title)}</h3>
            <p class="consult-desc">${t(item.desc)}</p>
            <p class="consult-prep">${t(item.prep)}</p>
          </div>
        `
        )
        .join("");

      consultSection.innerHTML = `
        <p class="consult-note">${t(con.note)}</p>
        <div class="consult-list">${cardsHtml}</div>
        <button type="button" class="cta-btn cta-secondary consult-copy-btn" id="copyConsultTemplateBtn">
          <span>${t(con.templateBtnLabel)}</span>
        </button>
      `;

      const copyConsultBtn = document.getElementById("copyConsultTemplateBtn");
      if (copyConsultBtn) {
        copyConsultBtn.addEventListener("click", () => {
          copyText(t(con.templateText), "已複製預約訊息範本，貼上 LINE／微信即可諮詢");
        });
      }
    }

    // 3. Contact list
    const contactList = document.getElementById("contactList");
    contactList.innerHTML = "";

    const rows = [];
    if (c.phone) {
      rows.push({
        type: "link",
        icon: ICONS.phone,
        label: "電話 Phone",
        value: c.phone,
        hint: "撥打",
        href: `tel:${c.phone.replace(/\s+/g, "")}`,
        external: false
      });
    }
    if (c.wechatId) {
      rows.push({
        type: "copy",
        icon: ICONS.wechat,
        label: "微信 WeChat",
        value: c.wechatId,
        hint: "複製 ID",
        copyValue: c.wechatId,
        copyMsg: `已複製微信號：${c.wechatId}`
      });
    }
    if (c.lineId) {
      rows.push({
        type: "link",
        icon: ICONS.line,
        label: "LINE",
        value: c.lineId,
        hint: "加好友",
        href: c.lineUrl,
        external: true
      });
    }
    if (c.email) {
      rows.push({
        type: "link",
        icon: ICONS.mail,
        label: "電子郵件 Email",
        value: c.email,
        hint: "寄信",
        href: `mailto:${c.email}`,
        external: false
      });
    }
    for (const site of c.websites) {
      rows.push({
        type: "link",
        icon: ICONS.globe,
        label: site.label,
        value: site.display,
        hint: "前往",
        href: site.url,
        external: true
      });
    }

    for (const row of rows) {
      const li = document.createElement("li");
      if (row.type === "copy") {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "contact-item";
        btn.innerHTML = `
          <span class="contact-icon" aria-hidden="true">${row.icon}</span>
          <span class="contact-text">
            <span class="contact-label">${t(row.label)}</span>
            <span class="contact-value">${t(row.value)}</span>
          </span>
          <span class="contact-hint">${t(row.hint)}</span>
        `;
        btn.addEventListener("click", () => copyText(row.copyValue, row.copyMsg));
        li.appendChild(btn);
      } else {
        const a = document.createElement("a");
        a.className = "contact-item";
        a.href = row.href;
        if (row.external) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.innerHTML = `
          <span class="contact-icon" aria-hidden="true">${row.icon}</span>
          <span class="contact-text">
            <span class="contact-label">${t(row.label)}</span>
            <span class="contact-value">${t(row.value)}</span>
          </span>
          <span class="contact-hint">${t(row.hint)}</span>
        `;
        li.appendChild(a);
      }
      contactList.appendChild(li);
    }

    // 4. Featured Book
    const book = data.featuredBook;
    document.getElementById("bookSpotlight").innerHTML = `
      <span class="book-badge">${t(book.badge)}</span>
      <h3 class="book-title">${t(book.title)}</h3>
      <p class="book-subtitle">${t(book.subtitle)}</p>
      <p class="book-meta">${t(book.publisher)} · ${book.isbn}</p>
      <p class="book-desc">${t(book.description)}</p>
      <a class="book-link" href="${book.url}" target="_blank" rel="noopener noreferrer">
        <span>${t(book.ctaLabel)}</span>
        <span aria-hidden="true">→</span>
      </a>
    `;

    // 5. About
    const aboutBody = document.getElementById("aboutBody");
    aboutBody.innerHTML = data.about.map((p) => `<p>${t(p)}</p>`).join("");

    // 6. Socials
    const socialsGrid = document.getElementById("socialsGrid");
    socialsGrid.innerHTML = "";
    for (const s of data.socials) {
      const iconHtml = ICONS[s.id] || ICONS.globe;
      if (s.action === "copy") {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "social-card";
        btn.innerHTML = `
          <span class="social-circle brand-${s.id}" aria-hidden="true">${iconHtml}</span>
          <span class="social-name">${t(s.name)}</span>
          <span class="social-handle">${t(s.handle)}</span>
        `;
        btn.addEventListener("click", () => copyText(s.copyText, `已複製 ${s.name}：${s.copyText}`));
        socialsGrid.appendChild(btn);
      } else {
        const a = document.createElement("a");
        a.className = "social-card";
        a.href = s.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = `
          <span class="social-circle brand-${s.id}" aria-hidden="true">${iconHtml}</span>
          <span class="social-name">${t(s.name)}</span>
          <span class="social-handle">${t(s.handle)}</span>
        `;
        socialsGrid.appendChild(a);
      }
    }

    // 7. Tag clouds
    renderTags("specialtiesCloud", data.specialties);
    renderTags("languagesCloud", data.languages);
    renderTags("servicesCloud", data.services);

    // 8. Portfolio
    const portfolioContainer = document.getElementById("portfolioContainer");
    portfolioContainer.innerHTML = "";
    for (const item of data.portfolio) {
      const block = document.createElement("div");
      block.className = "portfolio-block";

      const strip = document.createElement("div");
      strip.className = "portfolio-strip";
      for (const img of item.images) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "portfolio-thumb";
        btn.innerHTML = `
          <img src="${img.src}" alt="${t(img.alt)}" loading="lazy" />
          <span class="portfolio-thumb-label">${t(img.label)}</span>
        `;
        btn.addEventListener("click", () => openLightbox(img.src, t(img.label)));
        strip.appendChild(btn);
      }

      block.appendChild(strip);

      const titleEl = document.createElement("h3");
      titleEl.className = "portfolio-title";
      titleEl.textContent = t(item.title);
      block.appendChild(titleEl);

      const capEl = document.createElement("p");
      capEl.className = "portfolio-caption";
      capEl.textContent = t(item.caption);
      block.appendChild(capEl);

      if (item.linkUrl) {
        const a = document.createElement("a");
        a.className = "portfolio-link";
        a.href = item.linkUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = t(item.linkLabel);
        block.appendChild(a);
      }
      portfolioContainer.appendChild(block);
    }

    // 9. Resume sections
    renderResumeList("experienceList", data.experience);
    renderResumeList("educationList", data.education);
    renderResumeList("certificatesList", data.certificates);
    renderResumeList("publicationsList", data.publications);

    document.getElementById("footerNote").textContent = t(data.footerNote);

    // Update static data-t elements
    document.querySelectorAll("[data-t]").forEach((el) => {
      if (!el.dataset.tcOrig) {
        el.dataset.tcOrig = el.textContent;
      }
      el.textContent = t(el.dataset.tcOrig);
    });
  }

  function renderTags(containerId, list) {
    const el = document.getElementById(containerId);
    el.innerHTML = list.map((item) => `<span class="tag-pill">${t(item)}</span>`).join("");
  }

  function renderResumeList(containerId, items) {
    const el = document.getElementById(containerId);
    el.innerHTML = items
      .map(
        (item) => `
      <div class="resume-item">
        <div class="resume-top">
          <h3 class="resume-title">${t(item.title)}</h3>
          <span class="resume-period">${t(item.period)}</span>
        </div>
        <p class="resume-org">${t(item.org)}</p>
        ${item.desc ? `<p class="resume-desc">${t(item.desc)}</p>` : ""}
      </div>
    `
      )
      .join("");
  }

  /* ---------- QR Code Modal ---------- */
  const qrModal = document.getElementById("qrModal");
  const qrContainer = document.getElementById("qrContainer");
  const qrUrlText = document.getElementById("qrUrlText");

  function openQrModal() {
    const shareUrl = getShareUrl();
    qrUrlText.textContent = shareUrl;
    if (window.SimpleQR) {
      qrContainer.innerHTML = window.SimpleQR.renderQRSVG(shareUrl, "#082F49");
    }
    qrModal.hidden = false;
  }

  function closeQrModal() {
    qrModal.hidden = true;
  }

  /* ---------- Lightbox Modal ---------- */
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightboxModal.hidden = false;
  }

  function closeLightbox() {
    lightboxModal.hidden = true;
  }

  /* ---------- 加微信 Modal ---------- */
  const wechatModal = document.getElementById("wechatModal");

  function openWechatModal() {
    copyText(data.contact.wechatId, `已複製微信號：${data.contact.wechatId}`);
    wechatModal.hidden = false;
  }

  function closeWechatModal() {
    wechatModal.hidden = true;
  }

  /* ---------- 分享按鈕 ---------- */
  async function handleShare() {
    const shareUrl = getShareUrl();
    const shareTitle = t(data.meta.siteTitle);
    const shareText = `${t(data.identity.nameZh)} ${data.identity.nameEn}｜${t(data.identity.role)}`;

    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch {
        // User cancelled or fallback to copy
      }
    }
    await copyText(shareUrl, "已複製名片網址");
    const btnText = document.getElementById("shareBtnText");
    if (btnText) {
      btnText.textContent = t("已複製");
      setTimeout(() => {
        btnText.textContent = t("分享");
      }, 1800);
    }
  }

  /* ---------- 事件綁定 ---------- */
  document.getElementById("saveVcfBtn").addEventListener("click", downloadVCard);
  document.getElementById("dockSaveBtn").addEventListener("click", downloadVCard);
  document.getElementById("addWechatBtn").addEventListener("click", openWechatModal);
  document.getElementById("wechatCloseBtn").addEventListener("click", closeWechatModal);
  wechatModal.addEventListener("click", (e) => {
    if (e.target === wechatModal) closeWechatModal();
  });
  document.getElementById("wechatCopyAgainBtn").addEventListener("click", () => {
    copyText(data.contact.wechatId, `已複製微信號：${data.contact.wechatId}`);
  });
  document.getElementById("shareBtn").addEventListener("click", handleShare);

  document.getElementById("qrOpenBtn").addEventListener("click", openQrModal);
  document.getElementById("dockQrBtn").addEventListener("click", openQrModal);
  document.getElementById("qrCloseBtn").addEventListener("click", closeQrModal);
  qrModal.addEventListener("click", (e) => {
    if (e.target === qrModal) closeQrModal();
  });
  document.getElementById("qrCopyUrlBtn").addEventListener("click", () => {
    copyText(getShareUrl(), "已複製名片網址");
  });

  document.getElementById("lightboxCloseBtn").addEventListener("click", closeLightbox);
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeQrModal();
      closeLightbox();
      closeWechatModal();
    }
  });

  // 繁／簡切換
  const langToggle = document.getElementById("langToggle");
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "tc" ? "sc" : "tc";
    document.documentElement.lang = currentLang === "sc" ? "zh-Hans" : "zh-Hant";
    langToggle.querySelectorAll(".lang-opt").forEach((el) => {
      el.classList.toggle("active", el.dataset.lang === currentLang);
    });
    renderProfile();
    showToast(currentLang === "sc" ? "已切换为简体中文" : "已切換為繁體中文");
  });

  // 初始渲染
  renderProfile();
})();
