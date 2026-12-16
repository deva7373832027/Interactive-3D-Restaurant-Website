/**
 * THE WOK — CHINESE KITCHEN BY THE SEA
 * Interactive 3D Transforms, Scroll Choreography, and Performance-First Engine
 * Zero frameworks. Reads all content from window.WOK_DATA (data.js).
 */
(function () {
  "use strict";

  const DATA = window.WOK_DATA;
  if (!DATA) return;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const formatINR = (num) => `${DATA.brand.currency}${Number(num).toLocaleString("en-IN")}`;

  /* -------------------------------------------------------
     0. CURSOR GLOW & NAVIGATION ACTIVE STATE
  -------------------------------------------------------- */
  const cursorGlow = $("#cursorGlow");
  if (cursorGlow && window.matchMedia("(hover: hover)").matches) {
    let gx = -500, gy = -500, tx = -500, ty = -500;
    window.addEventListener("pointermove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
    }, { passive: true });
    function moveGlow() {
      gx += (tx - gx) * 0.14;
      gy += (ty - gy) * 0.14;
      cursorGlow.style.left = `${gx}px`;
      cursorGlow.style.top = `${gy}px`;
      requestAnimationFrame(moveGlow);
    }
    requestAnimationFrame(moveGlow);
  }

  // Mobile Menu Drawer
  const mobileMenuBtn = $("#mobileMenuBtn");
  const mobileDrawer = $("#mobileDrawer");
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = mobileDrawer.hidden;
      mobileDrawer.hidden = !open;
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });
    $$("a", mobileDrawer).forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scrollspy for Floating Nav Pills
  const navPills = $$(".nav-pill");
  const spyIds = ["hero", "cocktails", "menu-book", "kitchen"];
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navPills.forEach((p) => p.classList.toggle("active", p.dataset.section === id));
        }
      });
    },
    { threshold: 0.25 }
  );
  spyIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) spyObserver.observe(el);
  });

  /* -------------------------------------------------------
     SHARED: PRE-BLURRED EMBER CANVAS PARTICLE ENGINE
  -------------------------------------------------------- */
  function createEmberSystem(canvasId, count = 24) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // Pre-render one glowing ember sprite (avoids expensive per-particle blur)
    const sprite = document.createElement("canvas");
    sprite.width = 32;
    sprite.height = 32;
    const sctx = sprite.getContext("2d");
    const grad = sctx.createRadialGradient(16, 16, 1, 16, 16, 16);
    grad.addColorStop(0, "rgba(255, 232, 145, 0.95)");
    grad.addColorStop(0.35, "rgba(246, 145, 30, 0.55)");
    grad.addColorStop(1, "rgba(234, 67, 29, 0)");
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 32, 32);

    let width = 0, height = 0;
    let visible = true;
    const particles = [];

    function resize() {
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || 600;
    }

    function spawn(init = false) {
      return {
        x: Math.random() * width,
        y: init ? Math.random() * height : height + 20,
        size: 8 + Math.random() * 18,
        vy: -(0.4 + Math.random() * 1.1),
        vx: (Math.random() - 0.5) * 0.45,
        alpha: 0.2 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2
      };
    }

    resize();
    for (let i = 0; i < count; i++) particles.push(spawn(true));
    window.addEventListener("resize", resize, { passive: true });

    const obs = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    }, { threshold: 0.01 });
    obs.observe(canvas);

    function tick() {
      if (visible) {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.phase += 0.03;
          p.x += p.vx + Math.sin(p.phase) * 0.25;
          p.y += p.vy;
          if (p.y < -30) Object.assign(p, spawn(false));
          ctx.globalAlpha = p.alpha;
          ctx.drawImage(sprite, p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  createEmberSystem("heroEmberCanvas", 22);
  createEmberSystem("kitchenEmberCanvas", 26);

  /* -------------------------------------------------------
     CRIMSON TICKERS
  -------------------------------------------------------- */
  const tickerHTML = DATA.tickerItems
    .map((t) => `<span class="ticker-item"><span>${t}</span><span class="ticker-star">✦</span></span>`)
    .join("");
  $$(".ticker-track").forEach((track) => {
    track.innerHTML = tickerHTML + tickerHTML + tickerHTML;
  });

  /* -------------------------------------------------------
     1. HERO: ROTATING TABLE & REAL OPENING HOURS PILL
  -------------------------------------------------------- */
  function updateOpenStatusPill() {
    const pill = $("#openStatusPill");
    const txt = $("#openStatusText");
    if (!pill || !txt) return;

    const now = new Date();
    const day = now.getDay();
    const mins = now.getHours() * 60 + now.getMinutes();
    const openMins = DATA.hours.openHour * 60 + DATA.hours.openMinute;
    const closeMins = DATA.hours.closeHour * 60 + DATA.hours.closeMinute;

    if (DATA.hours.closedDays.includes(day)) {
      pill.classList.add("is-closed");
      txt.textContent = `CLOSED TODAY · OPENS TUE ${DATA.hours.openFormatted}`;
    } else if (mins >= openMins && mins <= closeMins) {
      pill.classList.remove("is-closed");
      txt.textContent = `OPEN NOW · UNTIL ${DATA.hours.closeFormatted}`;
    } else {
      pill.classList.add("is-closed");
      txt.textContent = `OPENS AT ${DATA.hours.openFormatted} · UNTIL ${DATA.hours.closeFormatted}`;
    }
  }
  updateOpenStatusPill();

  const dishes = DATA.signatureDishes;
  const heroTable = $("#heroTable");
  const heroDishesRing = $("#heroDishesRing");
  const heroDots = $("#heroDots");
  const heroTitle = $("#heroTitle");
  const heroTitleTop = $("#heroTitleTop");
  const heroTitleBottom = $("#heroTitleBottom");
  const heroDesc = $("#heroDesc");
  const heroPrice = $("#heroPrice");
  const heroIndex = $("#heroIndex");
  const heroCategory = $("#heroCategory");
  const heroVegMark = $("#heroVegMark");
  const tableTurntableWrap = $("#tableTurntableWrap");

  let activeDishIdx = 2; // Start on Kung Pao Prawns (03 / 08) like editorial showcase
  let currentRotationDeg = 0;
  const FRONT_ANGLE = 195; // Front-left facing the reader

  // Progressive image swap: load small first, swap large only after decode()
  function loadProgressiveDishImage(imgEl, smallSrc, largeSrc) {
    imgEl.src = smallSrc;
    const hi = new Image();
    hi.src = largeSrc;
    const swap = () => {
      if (hi.decode) {
        hi.decode().then(() => { imgEl.src = largeSrc; }).catch(() => { imgEl.src = largeSrc; });
      } else {
        imgEl.src = largeSrc;
      }
    };
    if (hi.complete) swap();
    else hi.onload = swap;
  }

  // Build 8 dishes in a ring + dot tabs
  const ringSlots = [];
  dishes.forEach((dish, i) => {
    const slotAngle = i * 45;
    const slot = document.createElement("div");
    slot.className = "ring-dish-slot";
    // Place on circle radius ~36% from center
    const rad = (slotAngle * Math.PI) / 180;
    const xPct = 50 + Math.cos(rad) * 35.5;
    const yPct = 50 + Math.sin(rad) * 35.5;
    slot.style.left = `${xPct}%`;
    slot.style.top = `${yPct}%`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ring-dish-btn";
    btn.setAttribute("aria-label", `Inspect ${dish.name}`);

    const img = document.createElement("img");
    img.alt = dish.name;
    loadProgressiveDishImage(img, dish.imageSmall, dish.imageLarge);
    btn.appendChild(img);

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (wasDragged) return;
      if (i === activeDishIdx) {
        openDishModal(dish);
      } else {
        goToDish(i);
      }
    });

    slot.appendChild(btn);
    heroDishesRing.appendChild(slot);
    ringSlots.push({ slot, btn });

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "hero-dot";
    dot.setAttribute("aria-label", dish.name);
    dot.addEventListener("click", () => goToDish(i));
    heroDots.appendChild(dot);
  });

  function applyTableRotation(deg) {
    heroTable.style.transform = `rotate(${deg}deg)`;
    ringSlots.forEach(({ btn }) => {
      btn.style.transform = `rotate(${-deg}deg)`;
    });
  }

  function goToDish(index, immediate = false) {
    const n = dishes.length;
    activeDishIdx = ((index % n) + n) % n;
    const targetDishAngle = activeDishIdx * 45;
    const desiredMod = FRONT_ANGLE - targetDishAngle;

    // Shortest angular delta from currentRotationDeg
    let delta = ((desiredMod - currentRotationDeg) % 360 + 540) % 360 - 180;
    currentRotationDeg += delta;

    if (immediate) heroTable.classList.add("is-dragging");
    applyTableRotation(currentRotationDeg);
    if (immediate) {
      requestAnimationFrame(() => heroTable.classList.remove("is-dragging"));
    }

    const d = dishes[activeDishIdx];
    heroTitle.classList.add("is-switching");
    setTimeout(() => {
      heroTitleTop.textContent = d.nameTop;
      heroTitleBottom.textContent = d.nameBottom;
      heroDesc.textContent = d.description;
      heroPrice.textContent = formatINR(d.price);
      heroIndex.textContent = `${d.index} / 08`;
      heroCategory.textContent = d.category;
      heroVegMark.className = `veg-mark ${d.veg ? "" : "non-veg"}`;
      heroTitle.classList.remove("is-switching");
    }, immediate ? 0 : 120);

    ringSlots.forEach(({ slot }, idx) => slot.classList.toggle("is-active", idx === activeDishIdx));
    $$(".hero-dot", heroDots).forEach((dot, idx) => dot.classList.toggle("active", idx === activeDishIdx));
  }

  goToDish(activeDishIdx, true);

  $("#heroPrev").addEventListener("click", () => goToDish(activeDishIdx - 1));
  $("#heroNext").addEventListener("click", () => goToDish(activeDishIdx + 1));

  // Pointer Drag to Spin the Table
  let isDraggingTable = false;
  let wasDragged = false;
  let startPointerAngle = 0;
  let startTableDeg = 0;

  function getPointerAngle(e) {
    const rect = heroTable.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;
  }

  tableTurntableWrap.addEventListener("pointerdown", (e) => {
    isDraggingTable = true;
    wasDragged = false;
    startPointerAngle = getPointerAngle(e);
    startTableDeg = currentRotationDeg;
    heroTable.classList.add("is-dragging");
    tableTurntableWrap.setPointerCapture(e.pointerId);
  });

  tableTurntableWrap.addEventListener("pointermove", (e) => {
    if (!isDraggingTable) return;
    const cur = getPointerAngle(e);
    let diff = cur - startPointerAngle;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    if (Math.abs(diff) > 4) wasDragged = true;
    currentRotationDeg = startTableDeg + diff;
    applyTableRotation(currentRotationDeg);
  });

  function endTableDrag() {
    if (!isDraggingTable) return;
    isDraggingTable = false;
    heroTable.classList.remove("is-dragging");
    // Snap to closest dish facing FRONT_ANGLE
    const rawIdx = Math.round((FRONT_ANGLE - currentRotationDeg) / 45);
    goToDish(rawIdx);
    setTimeout(() => { wasDragged = false; }, 50);
  }
  tableTurntableWrap.addEventListener("pointerup", endTableDrag);
  tableTurntableWrap.addEventListener("pointercancel", endTableDrag);

  // Dish Detail Modal + Loose Ingredient Explosion
  const PROP_EMOJIS = {
    dried_chilli: "🌶️",
    fresh_chilli: "🌶️",
    anise: "✴️",
    garlic: "🧄",
    lime: "🍋‍🟩",
    ginger: "🫚",
    scallion: "🧅",
    coriander: "🌿",
    peppercorn: "⚫",
    cashew: "🥜",
    mint: "🍃",
    mango: "🥭"
  };

  const dishModal = $("#dishModal");
  const dishExplodeOrbit = $("#dishExplodeOrbit");
  let modalCurrentDish = null;

  function openDishModal(dish) {
    modalCurrentDish = dish;
    $("#modalDishImg").src = dish.imageLarge;
    $("#modalDishImg").alt = dish.name;
    $("#modalDishCn").textContent = dish.chinese;
    $("#modalDishName").textContent = dish.name;
    $("#modalDishDesc").textContent = dish.description;
    $("#modalDishPrice").textContent = formatINR(dish.price);

    dishExplodeOrbit.innerHTML = "";
    const count = dish.ingredients.length;
    dish.ingredients.forEach((ing, idx) => {
      const el = document.createElement("div");
      el.className = "explode-prop";
      const angle = ((idx / count) * Math.PI * 2) - Math.PI / 2;
      const dist = 122 + (idx % 2) * 20;
      el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
      el.style.setProperty("--rot", `${(idx % 2 === 0 ? 1 : -1) * (4 + idx * 2)}deg`);
      el.style.animationDelay = `${0.08 + idx * 0.06}s`;
      el.innerHTML = `<span class="explode-prop-icon">${PROP_EMOJIS[ing.prop] || "✨"}</span><span>${ing.label}</span>`;
      dishExplodeOrbit.appendChild(el);
    });

    dishModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeDishModal() {
    dishModal.hidden = true;
    document.body.style.overflow = "";
  }

  $("#btnViewDish").addEventListener("click", () => openDishModal(dishes[activeDishIdx]));
  $("#dishModalClose").addEventListener("click", closeDishModal);
  $("#dishModalBackdrop").addEventListener("click", closeDishModal);

  $("#modalAddTableBtn").addEventListener("click", () => {
    if (!modalCurrentDish) return;
    addDishToTable(modalCurrentDish.id);
    closeDishModal();
    document.getElementById("set-table").scrollIntoView({ behavior: "smooth" });
  });

  /* -------------------------------------------------------
     2. SET YOUR OWN TABLE
  -------------------------------------------------------- */
  const tableOrder = {}; // dishId -> qty
  let activeTableTab = DATA.tableTabs[0];
  const builderTabs = $("#builderTabs");
  const builderDishList = $("#builderDishList");
  const builderPlatesLayer = $("#builderPlatesLayer");
  const builderTableEmpty = $("#builderTableEmpty");
  const ticketCount = $("#ticketCount");
  const ticketItems = $("#ticketItems");
  const ticketTotal = $("#ticketTotal");

  // 8 curated positions on the round linen table
  const TABLE_SPOTS = [
    { x: 50, y: 24 },
    { x: 76, y: 39 },
    { x: 70, y: 71 },
    { x: 32, y: 72 },
    { x: 24, y: 40 },
    { x: 50, y: 50 },
    { x: 64, y: 23 },
    { x: 36, y: 25 }
  ];

  function renderTableTabs() {
    builderTabs.innerHTML = "";
    DATA.tableTabs.forEach((tab) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tab-chip ${tab === activeTableTab ? "active" : ""}`;
      btn.textContent = tab;
      btn.addEventListener("click", () => {
        activeTableTab = tab;
        renderTableTabs();
        renderTableDishList();
      });
      builderTabs.appendChild(btn);
    });
  }

  function renderTableDishList() {
    const filtered = DATA.tableDishes.filter((d) => d.tab === activeTableTab);
    builderDishList.innerHTML = "";
    filtered.forEach((dish) => {
      const qty = tableOrder[dish.id] || 0;
      const row = document.createElement("div");
      row.className = "builder-dish-row";
      row.innerHTML = `
        <div class="builder-dish-thumb">
          <img src="${dish.image}" alt="${dish.name}" loading="lazy" />
          ${qty > 0 ? `<span class="thumb-badge">${qty}</span>` : ""}
        </div>
        <div class="builder-dish-info">
          <h4>${dish.name.toUpperCase()} <span class="veg-mark ${dish.veg ? "" : "non-veg"}"><span></span></span></h4>
          <p>${dish.desc}</p>
        </div>
        <span class="builder-dish-price">${formatINR(dish.price)}</span>
        <button type="button" class="btn-add-circle" aria-label="Add ${dish.name} to table">+</button>
      `;
      row.querySelector(".btn-add-circle").addEventListener("click", () => addDishToTable(dish.id));
      builderDishList.appendChild(row);
    });
  }

  function renderTablePlatesAndTicket() {
    const entries = Object.entries(tableOrder).filter(([, q]) => q > 0);
    builderTableEmpty.classList.toggle("is-hidden", entries.length > 0);

    // Plates on table
    builderPlatesLayer.innerHTML = "";
    entries.slice(0, TABLE_SPOTS.length).forEach(([id, qty], idx) => {
      const dish = DATA.tableDishes.find((d) => d.id === id);
      if (!dish) return;
      const pos = TABLE_SPOTS[idx];
      const plate = document.createElement("div");
      plate.className = "placed-plate";
      plate.style.left = `${pos.x}%`;
      plate.style.top = `${pos.y}%`;
      plate.innerHTML = `
        <img src="${dish.image}" alt="${dish.name}" />
        ${qty > 1 ? `<span class="plate-qty-badge">× ${qty}</span>` : ""}
      `;
      builderPlatesLayer.appendChild(plate);
    });

    // Ticket summary
    let totalItems = 0;
    let totalCost = 0;
    if (entries.length === 0) {
      ticketItems.innerHTML = `<p class="ticket-empty-msg">Your table is waiting. Add dishes from the left to build a pre-order.</p>`;
    } else {
      ticketItems.innerHTML = "";
      entries.forEach(([id, qty]) => {
        const dish = DATA.tableDishes.find((d) => d.id === id);
        if (!dish) return;
        totalItems += qty;
        totalCost += dish.price * qty;
        const line = document.createElement("div");
        line.className = "ticket-row";
        line.innerHTML = `
          <span class="ticket-row-name">${qty > 1 ? `${qty} × ` : ""}${dish.name}</span>
          <span class="ticket-row-right">
            <span>${formatINR(dish.price * qty)}</span>
            <button type="button" class="ticket-minus-btn" aria-label="Remove one ${dish.name}">−</button>
          </span>
        `;
        line.querySelector(".ticket-minus-btn").addEventListener("click", () => {
          tableOrder[id] = Math.max(0, (tableOrder[id] || 0) - 1);
          if (tableOrder[id] === 0) delete tableOrder[id];
          renderTableDishList();
          renderTablePlatesAndTicket();
        });
        ticketItems.appendChild(line);
      });
    }
    ticketCount.textContent = `— ${totalItems} ${totalItems === 1 ? "ITEM" : "ITEMS"}`;
    ticketTotal.textContent = formatINR(totalCost);
  }

  function addDishToTable(dishId) {
    tableOrder[dishId] = (tableOrder[dishId] || 0) + 1;
    renderTableDishList();
    renderTablePlatesAndTicket();
  }

  $("#ticketClearBtn").addEventListener("click", () => {
    Object.keys(tableOrder).forEach((k) => delete tableOrder[k]);
    renderTableDishList();
    renderTablePlatesAndTicket();
  });

  // Seed 2 starter dishes for an inviting initial preview, or let user customize freely
  addDishToTable("xlb");
  addDishToTable("kungpao");
  renderTableTabs();
  renderTableDishList();

  /* -------------------------------------------------------
     3. KITCHEN COMBOS + 3D TILT CARDS
  -------------------------------------------------------- */
  const combosGrid = $("#combosGrid");
  DATA.combos.forEach((c) => {
    const card = document.createElement("article");
    card.className = "combo-card";
    card.innerHTML = `
      <div class="combo-photo">
        <img src="${c.image}" alt="${c.title}" loading="lazy" />
        <span class="combo-tag">${c.tag}</span>
        <div class="combo-badge-row">
          <span class="combo-cat-pill">${c.badge}</span>
          <span class="combo-rating-pill">${c.rating} ★ · ${c.reviews}</span>
        </div>
      </div>
      <div class="combo-body">
        <h3>${c.title}</h3>
        <p>${c.subtitle}</p>
        <div class="combo-price-bar">
          <div>
            <span class="combo-old">${formatINR(c.oldPrice)}</span>
            <span class="combo-new">${formatINR(c.price)}</span>
          </div>
          <span class="combo-save">Save ${formatINR(c.save)}</span>
        </div>
      </div>
    `;

    // 3D micro-tilt on hover
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -8;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
    combosGrid.appendChild(card);
  });

  /* -------------------------------------------------------
     4. DINING AT THE WOK (STRIPS: HOVER DESKTOP, TAP > SCROLL MOBILE)
  -------------------------------------------------------- */
  const diningStripsEl = $("#diningStrips");
  const stripEls = [];
  let tapLockedScrollY = null;

  function openDiningStrip(idx) {
    stripEls.forEach((el, i) => el.classList.toggle("is-open", i === idx));
  }

  DATA.diningStrips.forEach((s, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `dining-strip ${idx === 1 ? "is-open" : ""}`;
    btn.style.backgroundImage = `url('${s.image}')`;
    btn.innerHTML = `
      <span class="strip-vertical-label">${s.label}</span>
      <div class="strip-open-overlay">
        <small>${s.subtitle}</small>
        <h3>${s.title}</h3>
      </div>
    `;

    btn.addEventListener("mouseenter", () => {
      if (window.innerWidth > 820) openDiningStrip(idx);
    });

    btn.addEventListener("click", () => {
      openDiningStrip(idx);
      if (window.innerWidth <= 820) {
        tapLockedScrollY = window.scrollY;
      }
    });

    diningStripsEl.appendChild(btn);
    stripEls.push(btn);
  });

  // Mobile scroll-driven opening (respecting tap lock until 1/3 viewport scrolled)
  window.addEventListener("scroll", () => {
    if (window.innerWidth > 820) return;
    if (tapLockedScrollY !== null) {
      if (Math.abs(window.scrollY - tapLockedScrollY) < window.innerHeight * 0.33) {
        return;
      }
      tapLockedScrollY = null;
    }
    const targetY = window.innerHeight * 0.55;
    let bestIdx = -1;
    let bestDist = Infinity;
    stripEls.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const mid = r.top + r.height / 2;
      const dist = Math.abs(mid - targetY);
      if (r.top < window.innerHeight && r.bottom > 0 && dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    });
    if (bestIdx !== -1) openDiningStrip(bestIdx);
  }, { passive: true });

  /* -------------------------------------------------------
     5. COCKTAIL REEL + TYPING HEADLINE + JELLY RIBBON
  -------------------------------------------------------- */
  // Typing & deleting first word
  const typingEl = $("#cocktailTypingWord");
  const words = ["WILDLY", "SERIOUSLY", "DELICIOUSLY"];
  let wIdx = 0, charIdx = words[0].length, deleting = true;

  function stepTypewriter() {
    const word = words[wIdx];
    if (deleting) {
      charIdx--;
      typingEl.textContent = word.slice(0, Math.max(0, charIdx));
      if (charIdx <= 0) {
        deleting = false;
        wIdx = (wIdx + 1) % words.length;
        setTimeout(stepTypewriter, 280);
        return;
      }
      setTimeout(stepTypewriter, 55);
    } else {
      charIdx++;
      typingEl.textContent = word.slice(0, charIdx);
      if (charIdx >= word.length) {
        deleting = true;
        setTimeout(stepTypewriter, 1600);
        return;
      }
      setTimeout(stepTypewriter, 85);
    }
  }
  setTimeout(stepTypewriter, 1500);

  // Jelly SVG Ribbon Wave + Pointer Physics (only runs when visible)
  const jellyWrap = $("#jellyRibbonWrap");
  const jellyBgPath = $("#jellyRibbonBgPath");
  const jellyTextPath = $("#jellyRibbonTextPath");
  const jellyTextEl = $("#jellyTextPathEl");
  const ribbonText = DATA.ribbonItems.map((r) => `  ✦  ${r}`).join("");
  jellyTextEl.textContent = ribbonText + ribbonText + ribbonText;

  let jellyVisible = false;
  let pointerX = 800, pointerY = 60, pointerActive = false;
  let ribbonPhase = 0;

  if (jellyWrap) {
    const jellyObs = new IntersectionObserver((entries) => {
      jellyVisible = entries[0].isIntersecting;
    }, { threshold: 0.01 });
    jellyObs.observe(jellyWrap);

    jellyWrap.addEventListener("pointermove", (e) => {
      const r = jellyWrap.getBoundingClientRect();
      pointerX = ((e.clientX - r.left) / r.width) * 1600;
      pointerY = ((e.clientY - r.top) / r.height) * 120;
      pointerActive = true;
    });
    jellyWrap.addEventListener("pointerleave", () => { pointerActive = false; });

    function animateJelly() {
      if (jellyVisible) {
        ribbonPhase += 0.035;
        const pts = [];
        for (let i = 0; i <= 8; i++) {
          const x = i * 200;
          let y = 60 + Math.sin(ribbonPhase + i * 0.9) * 18;
          if (pointerActive) {
            const dx = Math.abs(x - pointerX);
            if (dx < 340) {
              const pull = (1 - dx / 340) * (pointerY - 60) * 0.65;
              y += pull;
            }
          }
          pts.push([x, y]);
        }
        const buildD = (offsetY) => {
          let d = `M ${pts[0][0]},${(pts[0][1] + offsetY).toFixed(1)}`;
          for (let i = 1; i < pts.length; i++) {
            const cx = (pts[i - 1][0] + pts[i][0]) / 2;
            const cy = (pts[i - 1][1] + pts[i][1]) / 2 + offsetY;
            d += ` Q ${pts[i - 1][0]},${(pts[i - 1][1] + offsetY).toFixed(1)} ${cx},${cy.toFixed(1)}`;
          }
          d += ` T 1640,${(pts[pts.length - 1][1] + offsetY).toFixed(1)}`;
          return d;
        };
        jellyBgPath.setAttribute("d", buildD(0));
        jellyTextPath.setAttribute("d", buildD(6));
      }
      requestAnimationFrame(animateJelly);
    }
    requestAnimationFrame(animateJelly);
  }

  // Render 8 Cocktail Cards + Scroll-Driven Horizontal Pin Reel
  const cocktailSection = $("#cocktails");
  const cocktailTrack = $("#cocktailTrack");
  const cocktailProgFill = $("#cocktailProgFill");
  const cocktailCounter = $("#cocktailCounter");
  const cocktailCards = [];

  DATA.cocktails.forEach((c) => {
    const card = document.createElement("article");
    card.className = "cocktail-card";
    card.innerHTML = `
      <span class="cocktail-num">${c.num}</span>
      <div class="cocktail-card-inner">
        <img src="${c.image}" alt="${c.name}" loading="lazy" />
        <div class="cocktail-card-grad"></div>
        <div class="cocktail-card-info">
          <h3>${c.name}</h3>
          <p>${c.notes}</p>
        </div>
      </div>
    `;
    cocktailTrack.appendChild(card);
    cocktailCards.push(card);
  });

  let reelTop = 0, reelSpan = 1, reelMaxX = 0;
  let currentReelX = 0, lastReelProgress = -1;

  function measureCocktailReel() {
    const trackWidth = cocktailTrack.scrollWidth;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    reelMaxX = Math.max(0, trackWidth - vw + vw * 0.08);
    const totalHeight = vh + reelMaxX + 260;
    cocktailSection.style.height = `${totalHeight}px`;
    reelTop = cocktailSection.offsetTop;
    reelSpan = Math.max(1, totalHeight - vh);
  }

  measureCocktailReel();
  window.addEventListener("resize", measureCocktailReel, { passive: true });

  function updateCocktailReel() {
    const sy = window.scrollY;
    const hold = 120;
    const raw = (sy - reelTop - hold) / Math.max(1, reelSpan - hold * 2);
    const p = clamp(raw, 0, 1);
    const targetX = -p * reelMaxX;
    const diff = targetX - currentReelX;

    if (Math.abs(diff) > 0.25 || Math.abs(p - lastReelProgress) > 0.001) {
      currentReelX += diff * 0.12;
      cocktailTrack.style.transform = `translate3d(${currentReelX.toFixed(1)}px, 0, 0)`;

      const wobble = clamp(diff * 0.035, -7, 7);
      cocktailCards.forEach((card, idx) => {
        const baseTilt = idx % 2 === 0 ? -1.2 : 1.2;
        card.style.transform = `rotate(${(baseTilt + wobble).toFixed(2)}deg)`;
      });

      if (Math.abs(p - lastReelProgress) > 0.004) {
        lastReelProgress = p;
        const activeNum = clamp(Math.round(p * 7) + 1, 1, 8);
        cocktailProgFill.style.width = `${12.5 + p * 87.5}%`;
        cocktailCounter.textContent = `0${activeNum} / 08`;
      }
    }
    requestAnimationFrame(updateCocktailReel);
  }
  requestAnimationFrame(updateCocktailReel);

  /* -------------------------------------------------------
     6. OFFERS SLIDER
  -------------------------------------------------------- */
  const offersTrack = $("#offersTrack");
  const offerDots = $("#offerDots");
  let offerIdx = 0;

  DATA.offers.forEach((o, i) => {
    const slide = document.createElement("div");
    slide.className = "offer-slide";
    slide.innerHTML = `
      <div>
        <span class="offer-eyebrow">${o.eyebrow}</span>
        <h3 class="offer-title">${o.titleLine1}<span>${o.titleLine2}</span></h3>
        <div class="offer-schedule">${o.schedule}</div>
        <div class="offer-bottom-row">
          <a href="#booking" class="btn-sun-pill"><span>${o.cta}</span><span class="circle-arrow">→</span></a>
          <div class="offer-note">
            <strong>${o.note}</strong>
            <span>${o.subNote}</span>
          </div>
        </div>
      </div>
      <div class="offer-visual">
        <img src="${o.image}" alt="${o.titleLine1}" class="offer-dish-img" loading="lazy" />
        <div class="offer-badge-circle">
          <small>${o.badgeTop}</small>
          <strong>${o.badgeBig}</strong>
          <small>${o.badgeSub}</small>
        </div>
      </div>
    `;
    offersTrack.appendChild(slide);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `offer-dot ${i === 0 ? "active" : ""}`;
    dot.setAttribute("aria-label", `Offer ${i + 1}`);
    dot.addEventListener("click", () => goToOffer(i));
    offerDots.appendChild(dot);
  });

  function goToOffer(i) {
    offerIdx = (i + DATA.offers.length) % DATA.offers.length;
    offersTrack.style.transform = `translateX(-${offerIdx * 100}%)`;
    $$(".offer-dot", offerDots).forEach((d, idx) => d.classList.toggle("active", idx === offerIdx));
  }

  $("#offerPrev").addEventListener("click", () => goToOffer(offerIdx - 1));
  $("#offerNext").addEventListener("click", () => goToOffer(offerIdx + 1));

  /* -------------------------------------------------------
     7. MENU BOOK (SCROLL-DRIVEN 3D PAGE TURNS, CRISP TEXT)
  -------------------------------------------------------- */
  const menuBookSection = $("#menu-book");
  const bookLeavesEl = $("#bookLeaves");
  const book3DWrapper = $("#book3DWrapper");
  const bookChipsEl = $("#bookChips");
  const chapters = DATA.menuBook.chapters; // 0 is Cover, 1..5 are spreads
  const leafObjs = [];

  // Build Cover Leaf (leaf 0) + Chapter Leaves
  // Leaf 0 front = Leather cover; Leaf 0 back = Intro / Welcome Left Page
  // Leaf i front = Chapter i Right Page (Dish List); Leaf i back = Next Chapter Left Photo Page
  const totalLeaves = chapters.length; // 6 leaves -> 0..5

  function buildLeftPageHTML(ch) {
    if (!ch) {
      return `<div class="leaf-face back cover-front"><div class="cover-frame"><span class="cover-cn">镬气</span><h3 class="cover-title">THE WOK</h3><span class="cover-sub">FINIS · SEE YOU AT SUNSET</span></div></div>`;
    }
    const tocRows = chapters.slice(1).map((c, idx) => `
      <div class="paper-toc-row">
        <span class="toc-cn">${c.chinese}</span>
        <span>${c.chip}</span>
        <span class="toc-dots"></span>
        <span>0${idx * 2 + 3}</span>
      </div>
    `).join("");

    return `
      <div class="leaf-face back paper-page">
        <div>
          <div class="paper-photo-box"><img src="${ch.leftPhoto}" alt="${ch.title}" loading="lazy" /></div>
          <div class="paper-left-cn">${ch.chinese}</div>
          <h4 class="paper-left-heading">${ch.leftHeading.replace("THE WOK", "<span>THE WOK</span>")}</h4>
          <p class="paper-left-copy">${ch.leftCopy}</p>
        </div>
        <div>
          <div class="paper-toc">${tocRows}</div>
          <div class="paper-footer-num"><span>${ch.pageNumLeft}</span><span>THE WOK · BY THE SEA</span></div>
        </div>
      </div>
    `;
  }

  function buildRightPageHTML(ch) {
    const rows = ch.items.map((item) => `
      <div class="paper-dish-row">
        <span class="veg-mark ${item.veg ? "" : "non-veg"}"><span></span></span>
        <div class="paper-dish-main">
          <span class="paper-dish-name">${item.name}</span>
          <span class="paper-leader"></span>
        </div>
        <span class="paper-dish-price">${formatINR(item.price)}</span>
        <div class="paper-dish-desc">${item.desc}</div>
      </div>
    `).join("");

    return `
      <div class="leaf-face front paper-page">
        <div>
          <div class="paper-right-head">
            <div class="paper-right-title-wrap">
              <span class="paper-right-cn">${ch.chinese}</span>
              <div>
                <small>${ch.chapterLabel}</small>
                <h3>${ch.title}</h3>
              </div>
            </div>
            <div class="paper-stamp">${ch.stamp}</div>
          </div>
          <p class="paper-tagline">${ch.tagline}</p>
          <div class="paper-dish-list">${rows}</div>
        </div>
        <div class="paper-footer-num"><span>Veg / Non-veg · taxes extra</span><span>${ch.pageNumRight}</span></div>
      </div>
    `;
  }

  for (let i = 0; i < totalLeaves; i++) {
    const leaf = document.createElement("div");
    leaf.className = "book-leaf";
    if (i === 0) {
      // Front: leather cover, Back: Chapter 1 left page
      leaf.innerHTML = `
        <div class="leaf-face front cover-front">
          <div class="cover-frame">
            <span class="cover-cn">${chapters[0].chinese}</span>
            <h3 class="cover-title">THE WOK</h3>
            <span class="cover-sub">CHINESE KITCHEN BY THE SEA</span>
          </div>
        </div>
        ${buildLeftPageHTML(chapters[1])}
      `;
    } else {
      const ch = chapters[i];
      const nextCh = chapters[i + 1] || null;
      leaf.innerHTML = buildRightPageHTML(ch) + buildLeftPageHTML(nextCh);
    }
    bookLeavesEl.appendChild(leaf);
    leafObjs.push(leaf);
  }

  // Chapter Chips
  chapters.forEach((ch, idx) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `book-chip ${idx === 0 ? "active" : ""}`;
    chip.textContent = ch.chip;
    chip.addEventListener("click", () => jumpToBookSpread(idx));
    bookChipsEl.appendChild(chip);
  });

  let bookTop = 0, bookSpan = 1;
  let bookProgress = 0;

  function measureMenuBook() {
    const vh = window.innerHeight;
    const isMobile = window.innerWidth <= 820;
    const totalH = vh * (1 + totalLeaves * (isMobile ? 0.42 : 0.6));
    menuBookSection.style.height = `${totalH}px`;
    bookTop = menuBookSection.offsetTop;
    bookSpan = Math.max(1, totalH - vh);
  }
  measureMenuBook();
  window.addEventListener("resize", measureMenuBook, { passive: true });

  function jumpToBookSpread(spreadIdx) {
    const frac = spreadIdx / totalLeaves;
    const targetScrollY = bookTop + frac * bookSpan;
    window.scrollTo({ top: targetScrollY, behavior: "smooth" });
  }

  $("#bookPrevBtn").addEventListener("click", () => {
    const cur = clamp(Math.round(bookProgress), 0, totalLeaves - 1);
    jumpToBookSpread(Math.max(0, cur - 1));
  });
  $("#bookNextBtn").addEventListener("click", () => {
    const cur = clamp(Math.round(bookProgress), 0, totalLeaves - 1);
    jumpToBookSpread(Math.min(totalLeaves - 1, cur + 1));
  });

  let lastBookP = -1;
  function updateMenuBook() {
    const sy = window.scrollY;
    const raw = clamp((sy - bookTop) / bookSpan, 0, 1);
    const target = raw * (totalLeaves - 0.15);
    bookProgress += (target - bookProgress) * 0.12;

    if (Math.abs(bookProgress - lastBookP) > 0.0008) {
      lastBookP = bookProgress;
      const isMobile = window.innerWidth <= 820;

      // Center book when cover closed vs open spread (whole pixels for crisp text)
      if (!isMobile) {
        const openRatio = clamp(bookProgress / 0.8, 0, 1);
        const shiftPx = Math.round((1 - openRatio) * -25);
        book3DWrapper.style.transform = `translateX(${shiftPx}%)`;
      } else {
        // Mobile single-page focus: shift right side into frame when opened
        const openRatio = clamp(bookProgress / 0.8, 0, 1);
        book3DWrapper.style.transform = openRatio > 0.5 ? "translateX(0)" : "translateX(0)";
      }

      // Find top flat pages on left & right piles
      let topRight = -1;
      let topLeft = -1;
      const tVals = [];

      for (let i = 0; i < totalLeaves; i++) {
        const t = clamp((bookProgress - i - 0.06) / 0.82, 0, 1);
        // Smooth ease
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        tVals.push(eased);
        if (eased === 0 && topRight === -1) topRight = i;
        if (eased === 1) topLeft = i;
      }

      leafObjs.forEach((leaf, i) => {
        const t = tVals[i];
        if (t === 0) {
          // Flat on right pile: ZERO 3D depth for crisp text
          leaf.style.display = i === topRight ? "block" : "none";
          leaf.style.transform = "rotateY(0deg)";
          leaf.style.zIndex = String(totalLeaves - i);
        } else if (t === 1) {
          // Flat on left pile: ZERO 3D depth for crisp text
          leaf.style.display = i === topLeft ? "block" : "none";
          leaf.style.transform = "rotateY(-180deg)";
          leaf.style.zIndex = String(i + 1);
        } else {
          // Mid-turn 3D lift
          leaf.style.display = "block";
          const lift = Math.sin(Math.PI * t) * 24;
          leaf.style.transform = `translateZ(${lift.toFixed(1)}px) rotateY(${(-180 * t).toFixed(2)}deg)`;
          leaf.style.zIndex = String(totalLeaves + 10);
        }
      });

      const activeChip = clamp(Math.round(bookProgress), 0, chapters.length - 1);
      $$(".book-chip", bookChipsEl).forEach((c, idx) => c.classList.toggle("active", idx === activeChip));
    }

    requestAnimationFrame(updateMenuBook);
  }
  requestAnimationFrame(updateMenuBook);

  /* -------------------------------------------------------
     8. FIRE & STEAM WIPE COMPARISON
  -------------------------------------------------------- */
  const fireSteamCard = $("#fireSteamCard");
  const fireClipLayer = $("#fireClipLayer");
  const wipeDivider = $("#wipeDivider");
  let wipePct = 45;
  let wipeAutoSweep = true;
  let wipeDragging = false;

  function setWipe(pct) {
    wipePct = clamp(pct, 6, 94);
    fireClipLayer.style.clipPath = `inset(0 ${(100 - wipePct).toFixed(2)}% 0 0)`;
    wipeDivider.style.left = `${wipePct.toFixed(2)}%`;
    wipeDivider.setAttribute("aria-valuenow", String(Math.round(wipePct)));
  }

  let sweepPhase = 0;
  function autoSweepLoop() {
    if (wipeAutoSweep) {
      sweepPhase += 0.018;
      setWipe(45 + Math.sin(sweepPhase) * 22);
      requestAnimationFrame(autoSweepLoop);
    }
  }
  requestAnimationFrame(autoSweepLoop);

  function updateWipeFromPointer(clientX) {
    const r = fireSteamCard.getBoundingClientRect();
    setWipe(((clientX - r.left) / r.width) * 100);
  }

  wipeDivider.addEventListener("pointerdown", (e) => {
    wipeAutoSweep = false;
    wipeDragging = true;
    wipeDivider.setPointerCapture(e.pointerId);
  });
  fireSteamCard.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button:not(.wipe-handle)")) return;
    wipeAutoSweep = false;
    wipeDragging = true;
    updateWipeFromPointer(e.clientX);
  });
  window.addEventListener("pointermove", (e) => {
    if (wipeDragging) updateWipeFromPointer(e.clientX);
  });
  window.addEventListener("pointerup", () => { wipeDragging = false; });

  wipeDivider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { wipeAutoSweep = false; setWipe(wipePct - 5); }
    if (e.key === "ArrowRight") { wipeAutoSweep = false; setWipe(wipePct + 5); }
  });

  /* -------------------------------------------------------
     9. EVERY NIGHT HAS A MOOD (INFINITE MARQUEE + TAP EXPAND)
  -------------------------------------------------------- */
  const moodViewport = $("#moodMarqueeViewport");
  const moodTrack = $("#moodMarqueeTrack");

  function createMoodCard(n) {
    const card = document.createElement("article");
    card.className = "mood-card";
    card.innerHTML = `
      <div class="mood-photo">
        <img src="${n.image}" alt="${n.title}" loading="lazy" />
        <span class="mood-day-pill">${n.tag}</span>
      </div>
      <div class="mood-bar">
        <h3>${n.title}</h3>
        <span class="mood-arrow-btn" aria-hidden="true">↗</span>
      </div>
      <div class="mood-details">
        <div class="mood-meta-row"><span>When</span><strong>${n.when}</strong></div>
        <p>${n.desc}</p>
      </div>
    `;
    card.addEventListener("click", () => {
      const wasOpen = card.classList.contains("is-expanded");
      $$(".mood-card.is-expanded", moodTrack).forEach((c) => c.classList.remove("is-expanded"));
      if (!wasOpen) {
        card.classList.add("is-expanded");
        moodViewport.classList.add("is-paused");
      } else {
        moodViewport.classList.remove("is-paused");
      }
    });
    return card;
  }

  // Render twice side-by-side for seamless infinite scroll
  [...DATA.barNights, ...DATA.barNights].forEach((night) => {
    moodTrack.appendChild(createMoodCard(night));
  });

  moodViewport.addEventListener("mouseenter", () => moodViewport.classList.add("is-paused"));
  moodViewport.addEventListener("mouseleave", () => {
    if (!$(".mood-card.is-expanded", moodTrack)) {
      moodViewport.classList.remove("is-paused");
    }
  });

  /* -------------------------------------------------------
     10. BOOKING CARD + PRE-ORDER CARRYOVER + 3D VENUE MODAL
  -------------------------------------------------------- */
  const bookingState = {
    dateLabel: "Today",
    time: DATA.hours.timeSlots[3],
    zoneId: DATA.seatZones[3].id,
    guests: 2,
    preorderSummary: ""
  };

  const bookingDateChips = $("#bookingDateChips");
  const bookingTimeChips = $("#bookingTimeChips");
  const bookingZoneGrid = $("#bookingZoneGrid");
  const bookingShowcaseImg = $("#bookingShowcaseImg");
  const ticketDateVal = $("#ticketDateVal");
  const ticketTimeVal = $("#ticketTimeVal");
  const ticketGuestsVal = $("#ticketGuestsVal");
  const ticketZoneVal = $("#ticketZoneVal");
  const ticketPreorderLine = $("#ticketPreorderLine");
  const carriedOrderBanner = $("#carriedOrderBanner");
  const carriedOrderText = $("#carriedOrderText");

  // Date chips: today + next 6 days, closed Mondays disabled
  const today = new Date();
  let pickedFirstOpen = false;
  for (let d = 0; d < 7; d++) {
    const dt = new Date(today);
    dt.setDate(today.getDate() + d);
    const isClosed = DATA.hours.closedDays.includes(dt.getDay());
    const label = d === 0
      ? "Today"
      : dt.toLocaleDateString("en-US", { weekday: "short", day: "numeric" });

    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "choice-chip";
    chip.textContent = isClosed ? `${label} (Closed)` : label;
    chip.disabled = isClosed;

    if (!isClosed && !pickedFirstOpen) {
      pickedFirstOpen = true;
      chip.classList.add("active");
      bookingState.dateLabel = label;
    }

    chip.addEventListener("click", () => {
      $$(".choice-chip", bookingDateChips).forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      bookingState.dateLabel = label;
      syncBookingTicket();
    });
    bookingDateChips.appendChild(chip);
  }

  // Time chips
  DATA.hours.timeSlots.forEach((slot) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `choice-chip ${slot === bookingState.time ? "active" : ""}`;
    chip.textContent = slot;
    chip.addEventListener("click", () => {
      $$(".choice-chip", bookingTimeChips).forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      bookingState.time = slot;
      syncBookingTicket();
    });
    bookingTimeChips.appendChild(chip);
  });

  // Seat zone chips
  function selectBookingZone(zoneId) {
    bookingState.zoneId = zoneId;
    const zone = DATA.seatZones.find((z) => z.id === zoneId) || DATA.seatZones[0];
    $$(".zone-chip", bookingZoneGrid).forEach((el) => {
      el.classList.toggle("active", el.dataset.zone === zoneId);
    });
    bookingShowcaseImg.src = zone.image;
    syncBookingTicket();
    sync3DPins();
  }

  DATA.seatZones.forEach((z) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `zone-chip ${z.id === bookingState.zoneId ? "active" : ""}`;
    btn.dataset.zone = z.id;
    btn.innerHTML = `<img src="${z.image}" alt="${z.name}" loading="lazy" /><span>${z.name}</span>`;
    btn.addEventListener("click", () => selectBookingZone(z.id));
    bookingZoneGrid.appendChild(btn);
  });

  // Guests stepper
  $("#guestsMinus").addEventListener("click", () => {
    bookingState.guests = clamp(bookingState.guests - 1, 1, 20);
    $("#guestsCount").textContent = bookingState.guests;
    syncBookingTicket();
  });
  $("#guestsPlus").addEventListener("click", () => {
    bookingState.guests = clamp(bookingState.guests + 1, 1, 20);
    $("#guestsCount").textContent = bookingState.guests;
    syncBookingTicket();
  });

  function syncBookingTicket() {
    const zone = DATA.seatZones.find((z) => z.id === bookingState.zoneId);
    ticketDateVal.textContent = bookingState.dateLabel;
    ticketTimeVal.textContent = bookingState.time;
    ticketGuestsVal.textContent = `${bookingState.guests} ${bookingState.guests === 1 ? "Guest" : "Guests"}`;
    ticketZoneVal.textContent = zone ? zone.name : "Terrace";
  }
  syncBookingTicket();

  // Carry pre-order from "Set your own table"
  $("#orderWithBookingBtn").addEventListener("click", () => {
    const entries = Object.entries(tableOrder).filter(([, q]) => q > 0);
    if (entries.length === 0) {
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
      return;
    }
    let total = 0;
    const names = [];
    entries.forEach(([id, q]) => {
      const dish = DATA.tableDishes.find((d) => d.id === id);
      if (!dish) return;
      total += dish.price * q;
      names.push(`${q > 1 ? `${q}× ` : ""}${dish.name}`);
    });
    const summary = `Pre-order · ${formatINR(total)} · ${names.slice(0, 3).join(", ")}${names.length > 3 ? ` +${names.length - 3} more` : ""}`;
    bookingState.preorderSummary = summary;
    carriedOrderText.textContent = summary;
    carriedOrderBanner.hidden = false;
    ticketPreorderLine.textContent = summary;
    ticketPreorderLine.hidden = false;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });

  $("#clearCarriedOrder").addEventListener("click", () => {
    bookingState.preorderSummary = "";
    carriedOrderBanner.hidden = true;
    ticketPreorderLine.hidden = true;
  });

  // Booking Submit -> Stamp "REQUESTED"
  $("#bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#guestName").value.trim();
    const phone = $("#guestPhone").value.trim();
    const feedback = $("#bookingFeedback");
    if (!name || phone.length < 6) {
      feedback.textContent = "Please enter your name and a valid phone number to hold your table.";
      return;
    }
    $("#bookingTicketStamp").hidden = false;
    feedback.textContent = `Table requested for ${name} (${bookingState.guests} guests · ${bookingState.dateLabel} at ${bookingState.time}). We'll confirm by SMS shortly.`;
  });

  /* -------------------------------------------------------
     INTERACTIVE 3D VENUE FLOORPLAN MODAL
  -------------------------------------------------------- */
  const venue3DModal = $("#venue3DModal");
  const venue3DStage = $("#venue3DStage");
  const venue3DScene = $("#venue3DScene");
  const v3dZonePins = $("#v3dZonePins");
  const v3dZoneName = $("#v3dZoneName");
  const v3dZoneMeta = $("#v3dZoneMeta");

  let rotX = 56, rotZ = -18;
  let dragging3D = false, last3DX = 0, last3DY = 0;

  function apply3DTransform() {
    venue3DScene.style.transform = `rotateX(${rotX}deg) rotateZ(${rotZ}deg)`;
  }

  function sync3DPins() {
    const z = DATA.seatZones.find((item) => item.id === bookingState.zoneId) || DATA.seatZones[0];
    v3dZoneName.textContent = z.name;
    v3dZoneMeta.textContent = `${z.sub} · ${z.capacity} · ${z.view}`;
    $$(".v3d-pin", v3dZonePins).forEach((pin) => {
      pin.classList.toggle("is-selected", pin.dataset.zone === bookingState.zoneId);
    });
  }

  DATA.seatZones.forEach((z) => {
    const pin = document.createElement("button");
    pin.type = "button";
    pin.className = "v3d-pin";
    pin.dataset.zone = z.id;
    pin.textContent = z.name;
    pin.style.transform = `translate3d(${z.coords.x}px, ${z.coords.y}px, ${z.coords.z}px) rotateX(-52deg)`;
    pin.addEventListener("click", (e) => {
      e.stopPropagation();
      selectBookingZone(z.id);
    });
    v3dZonePins.appendChild(pin);
  });
  sync3DPins();

  function open3DVenueModal() {
    venue3DModal.hidden = false;
    document.body.style.overflow = "hidden";
    apply3DTransform();
  }
  function close3DVenueModal() {
    venue3DModal.hidden = true;
    document.body.style.overflow = "";
  }

  ["#nav3DBtn", "#open3DVenueBtn", "#booking3DBtn", "#bookingOpen3DBtn"].forEach((id) => {
    const el = $(id);
    if (el) el.addEventListener("click", open3DVenueModal);
  });
  $("#venue3DClose").addEventListener("click", close3DVenueModal);
  $("#venue3DBackdrop").addEventListener("click", close3DVenueModal);
  $("#v3dConfirmBtn").addEventListener("click", () => {
    close3DVenueModal();
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });

  venue3DStage.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".v3d-pin")) return;
    dragging3D = true;
    last3DX = e.clientX;
    last3DY = e.clientY;
    venue3DStage.setPointerCapture(e.pointerId);
  });
  venue3DStage.addEventListener("pointermove", (e) => {
    if (!dragging3D) return;
    rotZ += (e.clientX - last3DX) * 0.35;
    rotX = clamp(rotX - (e.clientY - last3DY) * 0.25, 25, 78);
    last3DX = e.clientX;
    last3DY = e.clientY;
    apply3DTransform();
  });
  venue3DStage.addEventListener("pointerup", () => { dragging3D = false; });
  venue3DStage.addEventListener("pointercancel", () => { dragging3D = false; });

  // Escape closes any open modal
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!dishModal.hidden) closeDishModal();
      if (!venue3DModal.hidden) close3DVenueModal();
    }
  });
})();
