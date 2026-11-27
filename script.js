const STORE_DATA = {
  india: {
    id: "india",
    name: { en: "India", ar: "الهند" },
    landmark: { en: "Taj Mahal", ar: "تاج محل" },
    currencyCode: "INR",
    currencySymbol: { en: "₹", ar: "روبية" },
    unitPrice: 2,
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80",
    desc: {
      en: "Welcome to the mazaj India store. Both signature hoodies are priced at 2 INR each.",
      ar: "أهلاً بك في متجر مزاج الهند. سعر كل هودي مميز هو ٢ روبية هندية."
    }
  },
  egypt: {
    id: "egypt",
    name: { en: "Egypt", ar: "مصر" },
    landmark: { en: "Pyramids", ar: "الأهرامات" },
    currencyCode: "EGP",
    currencySymbol: { en: "EGP", ar: "جنيه" },
    unitPrice: 2,
    image:
      "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=900&q=80",
    desc: {
      en: "Welcome to the mazaj Egypt store. Both signature hoodies are priced at 2 EGP each.",
      ar: "أهلاً بك في متجر مزاج مصر. سعر كل هودي مميز هو ٢ جنيه مصري."
    }
  },
  usa: {
    id: "usa",
    name: { en: "USA", ar: "أمريكا" },
    landmark: { en: "Statue of Liberty", ar: "تمثال الحرية" },
    currencyCode: "USD",
    currencySymbol: { en: "$", ar: "دولار" },
    unitPrice: 2,
    image:
      "https://images.unsplash.com/photo-1494449880320-18d3dae5d16e?auto=format&fit=crop&fm=jpg&q=80&w=900",
    desc: {
      en: "Welcome to the mazaj USA store. Both signature hoodies are priced at 2 USD each.",
      ar: "أهلاً بك في متجر مزاج أمريكا. سعر كل هودي مميز هو ٢ دولار أمريكي."
    }
  },
  uae: {
    id: "uae",
    name: { en: "UAE", ar: "الإمارات" },
    landmark: { en: "Burj Khalifa", ar: "برج خليفة" },
    currencyCode: "AED",
    currencySymbol: { en: "AED", ar: "درهم" },
    unitPrice: 2,
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80",
    desc: {
      en: "Welcome to the mazaj UAE store. Both signature hoodies are priced at 2 AED each.",
      ar: "أهلاً بك في متجر مزاج الإمارات. سعر كل هودي مميز هو ٢ درهم إماراتي."
    }
  }
};

const PRODUCTS = [
  {
    id: "white-hoodie",
    variant: "white",
    name: { en: "mazaj Pure White Hoodie", ar: "هودي مزاج أبيض نقي" },
    badge: { en: "WHITE EDITION", ar: "إصدار أبيض" },
    overview: {
      en: "Clean heavyweight cotton hoodie in crisp white with a relaxed drop-shoulder fit, soft brushed fleece lining, and subtle mazaj mood styling.",
      ar: "هودي قطن تقيل باللون الأبيض النقي بقصة مريحة، بطانة فليس ناعمة، ولمسة ستايل مزاج اليومية."
    },
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "black-hoodie",
    variant: "black",
    name: { en: "mazaj Obsidian Black Hoodie", ar: "هودي مزاج أسود داكن" },
    badge: { en: "BLACK EDITION", ar: "إصدار أسود" },
    overview: {
      en: "Deep obsidian black hoodie crafted for all-day comfort and street versatility, featuring double-lined hood construction and structured rib cuffs.",
      ar: "هودي أسود داكن مصمم للراحة اليومية والستايل العملي، بقبعة مزدوجة وأساور مضلعة متماسكة."
    },
    image:
      "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=80"
  }
];

const UI_TEXT = {
  en: {
    cartBtn: "Cart",
    eyebrow: "GLOBAL CLOTHING BRAND",
    heroTitle: 'Wear your mood. <span class="gold-accent">Everywhere.</span>',
    heroDesc:
      "<strong>mazaj (مزاج)</strong> is a contemporary clothing brand built around mood, movement, and everyday comfort. Explore our signature white and black hoodies across four iconic destinations—each with its own local currency and dedicated store checkout.",
    hl1Title: "Signature Drops",
    hl1Sub: "White & Black Hoodies",
    hl2Title: "Local Pricing",
    hl2Sub: "2 units in each store currency",
    hl3Title: "Single-Store Cart",
    hl3Sub: "Shop one country store at a time",
    campaignBadge: "MAZAJ EDITION",
    campaignSub: "Wear your mood.",
    campaignCities: "INDIA • EGYPT • USA • UAE",
    tagWhite: "01 / WHITE HOODIE",
    tagBlack: "02 / BLACK HOODIE",
    regionsTag: "REGIONAL STORES",
    regionsTitle: "Choose Your Destination",
    regionsSubtitle:
      "Select any circle below to enter that country’s store. Each store uses its own local currency and separate cart total.",
    backBtn: "All Destinations",
    storeRule:
      "Single-store checkout active: adding items from another country will ask to switch stores.",
    sizeLabel: "Size:",
    addToCart: "Add to Cart",
    cartTitle: "Your Store Cart",
    noActiveStore: "No active store yet",
    cartEmpty: "Your cart is empty. Pick a country circle and add a white or black hoodie.",
    totalLabel: "Total",
    clearBtn: "Clear",
    checkoutBtn: "Checkout",
    switchTitle: "Switch Store?",
    switchDesc:
      "You cannot buy items from more than one store at a time. Switching stores will clear your current cart. Continue?",
    keepCart: "Keep Current Cart",
    switchReset: "Switch & Reset Cart",
    addedToast: "Added to cart!",
    checkoutToast: "Order summary ready for",
    clearedToast: "Cart cleared."
  },
  ar: {
    cartBtn: "السلة",
    eyebrow: "براند ملابس عالمي",
    heroTitle: 'البس مودك. <span class="gold-accent">في كل مكان.</span>',
    heroDesc:
      "<strong>مزاج (mazaj)</strong> براند ملابس عصري مبني على المود والحركة والراحة اليومية. تصفح الهوديز الأساسية الأبيض والأسود في أربع وجهات—لكل دولة عملتها وحسابها المستقل.",
    hl1Title: "تشكيلة أساسية",
    hl1Sub: "هودي أبيض وهودي أسود",
    hl2Title: "سعر محلي ثابت",
    hl2Sub: "٢ من عملة كل دولة",
    hl3Title: "سلة لمتجر واحد",
    hl3Sub: "الشراء من دولة واحدة في المرة",
    campaignBadge: "إصدار مزاج",
    campaignSub: "البس مودك.",
    campaignCities: "الهند • مصر • أمريكا • الإمارات",
    tagWhite: "٠١ / هودي أبيض",
    tagBlack: "٠٢ / هودي أسود",
    regionsTag: "المتاجر الإقليمية",
    regionsTitle: "اختار وجهتك",
    regionsSubtitle:
      "اضغط على أي دايرة للدخول لمتجر الدولة دي. كل متجر ليه عملته وحسابه المستقل تماماً.",
    backBtn: "كل الدول",
    storeRule:
      "نظام المتجر الواحد مفعل: لو حبيت تضيف من دولة تانية هيطلب منك تبديل المتجر وتصفير السلة الحالية.",
    sizeLabel: "المقاس:",
    addToCart: "أضف إلى السلة",
    cartTitle: "سلة المتجر",
    noActiveStore: "لا يوجد متجر نشط حالياً",
    cartEmpty: "السلة فاضية حالياً. اختار دايرة دولة وأضف الهودي الأبيض أو الأسود.",
    totalLabel: "الإجمالي",
    clearBtn: "تفريغ",
    checkoutBtn: "إتمام الحساب",
    switchTitle: "تبديل المتجر؟",
    switchDesc:
      "لا يمكنك الشراء من أكثر من متجر في نفس الوقت. تبديل المتجر سيقوم بتفريغ السلة الحالية، هل تريد المتابعة؟",
    keepCart: "الإبقاء على السلة الحالية",
    switchReset: "تبديل وتفريغ السلة",
    addedToast: "تمت الإضافة إلى السلة!",
    checkoutToast: "تم تجهيز إجمالي الفاتورة لمتجر",
    clearedToast: "تم تفريغ السلة."
  }
};

const state = {
  lang: "en",
  activeStoreId: null,
  cartStoreId: null,
  cartItems: [],
  selectedSizes: {
    "white-hoodie": "L",
    "black-hoodie": "L"
  },
  pendingStoreSwitch: null
};

const els = {
  circlesGrid: document.getElementById("circlesGrid"),
  storefrontSection: document.getElementById("storefrontSection"),
  productsGrid: document.getElementById("productsGrid"),
  storeTitle: document.getElementById("storeTitle"),
  storeCurrencyChip: document.getElementById("storeCurrencyChip"),
  storeDesc: document.getElementById("storeDesc"),
  backToCirclesBtn: document.getElementById("backToCirclesBtn"),
  openCartBtn: document.getElementById("openCartBtn"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartBackdrop: document.getElementById("cartBackdrop"),
  cartBody: document.getElementById("cartBody"),
  cartCountBadge: document.getElementById("cartCountBadge"),
  cartStoreLabel: document.getElementById("cartStoreLabel"),
  cartTotalValue: document.getElementById("cartTotalValue"),
  clearCartBtn: document.getElementById("clearCartBtn"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  switchModalBackdrop: document.getElementById("switchModalBackdrop"),
  cancelSwitchBtn: document.getElementById("cancelSwitchBtn"),
  confirmSwitchBtn: document.getElementById("confirmSwitchBtn"),
  toast: document.getElementById("toast")
};

function formatPrice(store, amount) {
  const unit = store.currencySymbol[state.lang];
  return `${amount} ${unit}`;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.add("hidden");
  }, 2400);
}

function applyLanguage(lang) {
  state.lang = lang;
  const isArabic = lang === "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  const t = UI_TEXT[lang];
  document.getElementById("cartBtnLabel").textContent = t.cartBtn;
  document.getElementById("heroEyebrow").textContent = t.eyebrow;
  document.getElementById("heroTitle").innerHTML = t.heroTitle;
  document.getElementById("heroDesc").innerHTML = t.heroDesc;
  document.getElementById("hl1Title").textContent = t.hl1Title;
  document.getElementById("hl1Sub").textContent = t.hl1Sub;
  document.getElementById("hl2Title").textContent = t.hl2Title;
  document.getElementById("hl2Sub").textContent = t.hl2Sub;
  document.getElementById("hl3Title").textContent = t.hl3Title;
  document.getElementById("hl3Sub").textContent = t.hl3Sub;
  document.getElementById("campaignBadge").textContent = t.campaignBadge;
  document.getElementById("campaignSub").textContent = t.campaignSub;
  document.getElementById("campaignCities").textContent = t.campaignCities;
  document.getElementById("tagWhite").textContent = t.tagWhite;
  document.getElementById("tagBlack").textContent = t.tagBlack;
  document.getElementById("regionsTag").textContent = t.regionsTag;
  document.getElementById("regionsTitle").textContent = t.regionsTitle;
  document.getElementById("regionsSubtitle").textContent = t.regionsSubtitle;
  document.getElementById("backBtnLabel").textContent = t.backBtn;
  document.getElementById("storeRuleBox").textContent = t.storeRule;
  document.getElementById("cartTitle").textContent = t.cartTitle;
  document.getElementById("cartTotalLabel").textContent = t.totalLabel;
  document.getElementById("clearCartBtn").textContent = t.clearBtn;
  document.getElementById("checkoutBtn").textContent = t.checkoutBtn;
  document.getElementById("switchModalTitle").textContent = t.switchTitle;
  document.getElementById("switchModalDesc").textContent = t.switchDesc;
  document.getElementById("cancelSwitchBtn").textContent = t.keepCart;
  document.getElementById("confirmSwitchBtn").textContent = t.switchReset;

  renderCircles();
  if (state.activeStoreId) {
    renderStorefront(state.activeStoreId);
  }
  renderCart();
}

function renderCircles() {
  els.circlesGrid.innerHTML = "";
  Object.values(STORE_DATA).forEach((store) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `region-circle-btn ${state.activeStoreId === store.id ? "active" : ""}`;
    btn.innerHTML = `
      <img class="region-circle-bg" src="${store.image}" alt="${store.name[state.lang]}" loading="lazy" />
      <div class="region-circle-scrim">
        <span class="region-landmark-pill">${store.landmark[state.lang]}</span>
        <span class="region-name">${store.name[state.lang]}</span>
        <span class="region-price-hint">${formatPrice(store, store.unitPrice)}</span>
      </div>
    `;
    btn.addEventListener("click", () => selectStore(store.id));
    els.circlesGrid.appendChild(btn);
  });
}

function selectStore(storeId) {
  state.activeStoreId = storeId;
  renderCircles();
  renderStorefront(storeId);
  els.storefrontSection.classList.remove("hidden");
  els.storefrontSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderStorefront(storeId) {
  const store = STORE_DATA[storeId];
  const t = UI_TEXT[state.lang];

  els.storeTitle.textContent = `${store.name[state.lang]} — ${store.landmark[state.lang]}`;
  els.storeCurrencyChip.textContent = `${store.currencyCode} (${store.currencySymbol[state.lang]})`;
  els.storeDesc.textContent = store.desc[state.lang];

  els.productsGrid.innerHTML = "";
  const sizes = ["S", "M", "L", "XL"];

  PRODUCTS.forEach((product) => {
    const activeSize = state.selectedSizes[product.id] || "L";
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-media">
        <img src="${product.image}" alt="${product.name[state.lang]}" loading="lazy" />
        <span class="color-pill ${product.variant === "white" ? "white-variant" : "black-variant"}">
          ${product.badge[state.lang]}
        </span>
      </div>
      <div class="product-body">
        <div class="product-top">
          <h3 class="product-name">${product.name[state.lang]}</h3>
          <span class="product-price">${formatPrice(store, store.unitPrice)}</span>
        </div>
        <p class="product-overview">${product.overview[state.lang]}</p>
        <div class="size-row">
          <span class="size-label">${t.sizeLabel}</span>
          ${sizes
            .map(
              (sz) =>
                `<button type="button" class="size-btn ${activeSize === sz ? "active" : ""}" data-size="${sz}">${sz}</button>`
            )
            .join("")}
        </div>
        <button type="button" class="btn-primary add-product-btn">${t.addToCart}</button>
      </div>
    `;

    card.querySelectorAll(".size-btn").forEach((sizeBtn) => {
      sizeBtn.addEventListener("click", () => {
        state.selectedSizes[product.id] = sizeBtn.dataset.size;
        renderStorefront(storeId);
      });
    });

    card.querySelector(".add-product-btn").addEventListener("click", () => {
      handleAddToCart(storeId, product.id, state.selectedSizes[product.id] || "L");
    });

    els.productsGrid.appendChild(card);
  });
}

function handleAddToCart(storeId, productId, size) {
  if (state.cartStoreId && state.cartStoreId !== storeId && state.cartItems.length > 0) {
    state.pendingStoreSwitch = { storeId, productId, size };
    els.switchModalBackdrop.classList.remove("hidden");
    return;
  }

  addItemDirectly(storeId, productId, size);
}

function addItemDirectly(storeId, productId, size) {
  state.cartStoreId = storeId;
  const key = `${productId}__${size}`;
  const existing = state.cartItems.find((item) => item.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cartItems.push({
      key,
      productId,
      size,
      qty: 1
    });
  }

  renderCart();
  showToast(UI_TEXT[state.lang].addedToast);
}

function updateItemQty(key, delta) {
  const idx = state.cartItems.findIndex((item) => item.key === key);
  if (idx === -1) return;

  state.cartItems[idx].qty += delta;
  if (state.cartItems[idx].qty <= 0) {
    state.cartItems.splice(idx, 1);
  }

  if (state.cartItems.length === 0) {
    state.cartStoreId = null;
  }

  renderCart();
}

function clearCart() {
  state.cartItems = [];
  state.cartStoreId = null;
  renderCart();
  showToast(UI_TEXT[state.lang].clearedToast);
}

function renderCart() {
  const t = UI_TEXT[state.lang];
  const totalQty = state.cartItems.reduce((sum, item) => sum + item.qty, 0);
  els.cartCountBadge.textContent = totalQty;

  if (!state.cartStoreId || state.cartItems.length === 0) {
    els.cartStoreLabel.textContent = t.noActiveStore;
    els.cartBody.innerHTML = `<div class="cart-empty">${t.cartEmpty}</div>`;
    els.cartTotalValue.textContent = "0";
    return;
  }

  const store = STORE_DATA[state.cartStoreId];
  els.cartStoreLabel.textContent = `${store.name[state.lang]} (${store.currencyCode})`;

  let totalAmount = 0;
  els.cartBody.innerHTML = "";

  state.cartItems.forEach((item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    const lineTotal = item.qty * store.unitPrice;
    totalAmount += lineTotal;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-info">
        <strong>${product.name[state.lang]}</strong>
        <span class="cart-item-meta">${t.sizeLabel} ${item.size} • ${formatPrice(store, lineTotal)}</span>
      </div>
      <div class="qty-controls">
        <button type="button" class="qty-btn minus-btn" aria-label="Decrease quantity">−</button>
        <span>${item.qty}</span>
        <button type="button" class="qty-btn plus-btn" aria-label="Increase quantity">+</button>
      </div>
    `;

    row.querySelector(".minus-btn").addEventListener("click", () => updateItemQty(item.key, -1));
    row.querySelector(".plus-btn").addEventListener("click", () => updateItemQty(item.key, 1));
    els.cartBody.appendChild(row);
  });

  els.cartTotalValue.textContent = formatPrice(store, totalAmount);
}

function toggleCart(open) {
  els.cartDrawer.classList.toggle("hidden", !open);
  els.cartBackdrop.classList.toggle("hidden", !open);
}

// Event Listeners
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

els.backToCirclesBtn.addEventListener("click", () => {
  els.storefrontSection.classList.add("hidden");
  state.activeStoreId = null;
  renderCircles();
  document.getElementById("regionsSection").scrollIntoView({ behavior: "smooth" });
});

els.openCartBtn.addEventListener("click", () => toggleCart(true));
els.closeCartBtn.addEventListener("click", () => toggleCart(false));
els.cartBackdrop.addEventListener("click", () => toggleCart(false));
els.clearCartBtn.addEventListener("click", clearCart);

els.checkoutBtn.addEventListener("click", () => {
  if (!state.cartStoreId || state.cartItems.length === 0) return;
  const store = STORE_DATA[state.cartStoreId];
  const total = state.cartItems.reduce((sum, item) => sum + item.qty * store.unitPrice, 0);
  showToast(`${UI_TEXT[state.lang].checkoutToast} ${store.name[state.lang]}: ${formatPrice(store, total)}`);
});

els.cancelSwitchBtn.addEventListener("click", () => {
  state.pendingStoreSwitch = null;
  els.switchModalBackdrop.classList.add("hidden");
});

els.confirmSwitchBtn.addEventListener("click", () => {
  const pending = state.pendingStoreSwitch;
  state.pendingStoreSwitch = null;
  els.switchModalBackdrop.classList.add("hidden");
  if (pending) {
    state.cartItems = [];
    state.cartStoreId = null;
    addItemDirectly(pending.storeId, pending.productId, pending.size);
  }
});

// Scroll Reveal Observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Initial Render
applyLanguage("en");
