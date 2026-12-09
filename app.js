
"use strict";

/* =========================================
   SAMSUNG STORE - MAIN JAVASCRIPT
========================================= */

const TELEGRAM_URL = "https://t.me/muhammadayub_011";

/* PRODUCT DATABASE */

const products = [
  // GALAXY S
  {id:1,name:"Galaxy S26 Ultra",series:"S",price:18999000,colors:["Black","Silver","Violet"],storage:[256,512,1024],image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700",description:"Premium Galaxy smartfon. Kuchli kamera va zamonaviy dizayn."},
  {id:2,name:"Galaxy S26+",series:"S",price:14999000,colors:["Black","White","Blue"],storage:[256,512],image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",description:"Katta ekran va yuqori unumdorlik."},
  {id:3,name:"Galaxy S26",series:"S",price:12999000,colors:["Black","White","Blue"],storage:[128,256,512],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Ixcham va kuchli Galaxy smartfon."},
  {id:4,name:"Galaxy S25 Ultra",series:"S",price:15999000,colors:["Black","Silver","Blue"],storage:[256,512,1024],image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700",description:"Ultra kamera va S Pen imkoniyatlari."},
  {id:5,name:"Galaxy S25+",series:"S",price:11999000,colors:["Black","White","Blue"],storage:[256,512],image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",description:"Katta ekranli flagman smartfon."},
  {id:6,name:"Galaxy S25",series:"S",price:9999000,colors:["Black","Blue","Silver"],storage:[128,256,512],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Yuqori unumdorlik va premium dizayn."},
  {id:7,name:"Galaxy S24 Ultra",series:"S",price:13999000,colors:["Black","Gray","Violet"],storage:[256,512,1024],image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700",description:"Professional fotografiya va S Pen."},
  {id:8,name:"Galaxy S24+",series:"S",price:9999000,colors:["Black","Gray","Violet"],storage:[256,512],image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",description:"Zamonaviy flagman tajribasi."},
  {id:9,name:"Galaxy S24",series:"S",price:7999000,colors:["Black","Blue","Violet"],storage:[128,256],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Har kuni uchun kuchli smartfon."},
  {id:10,name:"Galaxy S23 Ultra",series:"S",price:10999000,colors:["Black","Green","Cream"],storage:[256,512,1024],image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700",description:"Yuqori darajadagi kamera va ekran."},
  {id:11,name:"Galaxy S23",series:"S",price:6499000,colors:["Black","Green","Cream"],storage:[128,256],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Kuchli va qulay smartfon."},
  {id:12,name:"Galaxy S22 Ultra",series:"S",price:7999000,colors:["Black","White","Green"],storage:[256,512],image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700",description:"Flagman imkoniyatlari."},
  {id:13,name:"Galaxy S22",series:"S",price:4999000,colors:["Black","White","Green"],storage:[128,256],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Kundalik foydalanish uchun."},

  // GALAXY Z
  {id:14,name:"Galaxy Z Fold7",series:"Z",price:19999000,colors:["Black","Silver","Blue"],storage:[256,512,1024],image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",description:"Buklanadigan premium Galaxy qurilmasi."},
  {id:15,name:"Galaxy Z Flip7",series:"Z",price:13999000,colors:["Black","Blue","Silver"],storage:[256,512],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Ixcham buklanadigan smartfon."},
  {id:16,name:"Galaxy Z Fold6",series:"Z",price:15999000,colors:["Black","Silver","Blue"],storage:[256,512,1024],image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",description:"Katta ekran va multitasking."},
  {id:17,name:"Galaxy Z Flip6",series:"Z",price:9999000,colors:["Black","Blue","Silver"],storage:[256,512],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Zamonaviy buklanadigan dizayn."},
  {id:18,name:"Galaxy Z Fold5",series:"Z",price:11999000,colors:["Black","Blue","Cream"],storage:[256,512,1024],image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",description:"Katta displeyli Galaxy Fold."},
  {id:19,name:"Galaxy Z Flip5",series:"Z",price:6999000,colors:["Black","Blue","Cream"],storage:[256,512],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Kichik o‘lchamdagi buklanadigan telefon."},

  // GALAXY A
  {id:20,name:"Galaxy A56",series:"A",price:5999000,colors:["Black","White","Blue"],storage:[128,256],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Muvozanatli imkoniyatlar va chiroyli dizayn."},
  {id:21,name:"Galaxy A36",series:"A",price:4499000,colors:["Black","White","Blue"],storage:[128,256],image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",description:"Kundalik vazifalar uchun qulay."},
  {id:22,name:"Galaxy A26",series:"A",price:3499000,colors:["Black","White","Blue"],storage:[128,256],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Zamonaviy ekran va kamera."},
  {id:23,name:"Galaxy A16",series:"A",price:2499000,colors:["Black","Blue","Gray"],storage:[128,256],image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",description:"Hamyonbop Galaxy smartfon."},
  {id:24,name:"Galaxy A06",series:"A",price:1599000,colors:["Black","Blue","Silver"],storage:[64,128],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Oddiy va qulay kundalik smartfon."},
  {id:25,name:"Galaxy A55",series:"A",price:4999000,colors:["Black","Blue","Silver"],storage:[128,256],image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",description:"Kuchli kamera va sifatli displey."},
  {id:26,name:"Galaxy A35",series:"A",price:3499000,colors:["Black","Blue","Violet"],storage:[128,256],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Kundalik foydalanish uchun Galaxy."},
  {id:27,name:"Galaxy A15",series:"A",price:1999000,colors:["Black","Blue","Gray"],storage:[128,256],image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",description:"Hamyonbop va qulay smartfon."},

  // GALAXY M
  {id:28,name:"Galaxy M56",series:"M",price:4499000,colors:["Black","Blue"],storage:[128,256],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Kuchli kundalik foydalanish."},
  {id:29,name:"Galaxy M55",series:"M",price:3999000,colors:["Black","Blue"],storage:[128,256],image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",description:"Galaxy M seriyasining zamonaviy modeli."},
  {id:30,name:"Galaxy M35",series:"M",price:2999000,colors:["Black","Blue"],storage:[128,256],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Kundalik vazifalar uchun smartfon."},
  {id:31,name:"Galaxy M15",series:"M",price:1999000,colors:["Black","Blue"],storage:[128,256],image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",description:"Qulay va samarali Galaxy qurilmasi."},

  // ADDITIONAL MODELS
  {id:32,name:"Galaxy S21 Ultra",series:"S",price:5999000,colors:["Black","Silver"],storage:[256,512],image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700",description:"Oldingi avlod flagman smartfoni."},
  {id:33,name:"Galaxy S21 FE",series:"S",price:3999000,colors:["Black","White","Violet"],storage:[128,256],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Galaxy flagman imkoniyatlari."},
  {id:34,name:"Galaxy A25",series:"A",price:2299000,colors:["Black","Blue","Yellow"],storage:[128,256],image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",description:"Kundalik ehtiyojlar uchun."},
  {id:35,name:"Galaxy A05s",series:"A",price:1699000,colors:["Black","Silver","Green"],storage:[64,128],image:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700",description:"Hamyonbop smartfon."}
];

/* STATE */

let cart = JSON.parse(localStorage.getItem("samsungCart") || "[]");
let currentSlide = 0;
let slideInterval = null;
let activeProduct = null;

const $ = id => document.getElementById(id);

const money = amount =>
  new Intl.NumberFormat("uz-UZ").format(amount) + " so‘m";

const saveCart = () => {
  localStorage.setItem("samsungCart", JSON.stringify(cart));
};

/* TRANSLATIONS */

const translations = {
  uz: {
    home:"Bosh sahifa",
    phones:"Smartfonlar",
    about:"Biz haqimizda",
    discover:"Batafsil ko‘rish",
    quality:"Premium sifat",
    qualityText:"Zamonaviy texnologiyalar",
    delivery:"Qulay xarid",
    deliveryText:"Telegram orqali buyurtma",
    support:"Yordam xizmati",
    supportText:"Siz uchun doimo tayyormiz",
    catalog:"Samsung kolleksiyasi",
    catalogText:"O‘zingizga mos Galaxy smartfonini tanlang.",
    navigation:"Navigatsiya",
    contact:"Bog‘lanish",
    cart:"Savatcha",
    total:"Jami:",
    checkout:"Buyurtma berish",
    profile:"Shaxsiy profil",
    name:"Ismingiz",
    phone:"Telefon raqamingiz",
    register:"Ro‘yxatdan o‘tish",
    logout:"Chiqish",
    demo:"Bu demo profil. Haqiqiy akkaunt server orqali yaratilmaydi.",
    aboutTitle:"Texnologiya yangi darajada.",
    aboutText:"Samsung Store — zamonaviy Galaxy qurilmalarini tanlash va ular bilan tanishish uchun yaratilgan onlayn do‘kon.",
    shopNow:"Xarid qilish"
  },
  ru: {
    home:"Главная",
    phones:"Смартфоны",
    about:"О нас",
    discover:"Подробнее",
    quality:"Премиум качество",
    qualityText:"Современные технологии",
    delivery:"Удобная покупка",
    deliveryText:"Заказ через Telegram",
    support:"Поддержка",
    supportText:"Мы всегда готовы помочь",
    catalog:"Коллекция Samsung",
    catalogText:"Выберите подходящий Galaxy.",
    navigation:"Навигация",
    contact:"Контакты",
    cart:"Корзина",
    total:"Итого:",
    checkout:"Оформить заказ",
    profile:"Личный профиль",
    name:"Ваше имя",
    phone:"Ваш номер телефона",
    register:"Регистрация",
    logout:"Выйти",
    demo:"Это демонстрационный профиль. Настоящая авторизация через сервер не выполняется.",
    aboutTitle:"Технологии нового уровня.",
    aboutText:"Samsung Store — онлайн-магазин для знакомства с устройствами Galaxy.",
    shopNow:"Купить"
  },
  en: {
    home:"Home",
    phones:"Smartphones",
    about:"About us",
    discover:"Discover more",
    quality:"Premium quality",
    qualityText:"Modern technology",
    delivery:"Easy shopping",
    deliveryText:"Order via Telegram",
    support:"Customer support",
    supportText:"We are always ready to help",
    catalog:"Samsung Collection",
    catalogText:"Choose your Galaxy smartphone.",
    navigation:"Navigation",
    contact:"Contact",
    cart:"Shopping cart",
    total:"Total:",
    checkout:"Place order",
    profile:"Personal profile",
    name:"Your name",
    phone:"Your phone number",
    register:"Register",
    logout:"Log out",
    demo:"This is a demo profile. No real server authentication is performed.",
    aboutTitle:"Technology at a new level.",
    aboutText:"Samsung Store is an online shop for discovering Galaxy devices.",
    shopNow:"Shop now"
  }
};

/* LANGUAGE */

function setLanguage(language) {
  const dictionary = translations[language] || translations.uz;

  document.documentElement.lang = language;
  $("languageSelect").value = language;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });

  localStorage.setItem("samsungLanguage", language);
}

$("languageSelect").addEventListener("change", event => {
  setLanguage(event.target.value);
});

/* THEME */

function setTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  $("themeToggle").textContent = theme === "dark" ? "☀" : "☾";
  localStorage.setItem("samsungTheme", theme);
}

$("themeToggle").addEventListener("click", () => {
  setTheme(document.body.classList.contains("dark") ? "light" : "dark");
});

/* PRODUCT IMAGE FALLBACK */

function imageFallback(image) {
  image.onerror = null;
  image.src = "data:image/svg+xml," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">
      <rect width="100%" height="100%" fill="#eeeeee"/>
      <rect x="145" y="65" width="110" height="250" rx="20"
        fill="#222222"/>
      <rect x="153" y="73" width="94" height="230" rx="14"
        fill="#777777"/>
      <text x="200" y="345" text-anchor="middle"
        font-size="14" fill="#222">Galaxy</text>
    </svg>
  `);
}

/* PRODUCT CARD */

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.name;
  image.loading = "lazy";
  image.onerror = () => imageFallback(image);

  const imageBox = document.createElement("div");
  imageBox.className = "product-image";

  const badge = document.createElement("span");
  badge.className = "product-badge";
  badge.textContent = "GALAXY";

  imageBox.append(image, badge);

  const info = document.createElement("div");
  info.className = "product-info";

  const title = document.createElement("h3");
  title.textContent = product.name;

  const description = document.createElement("p");
  description.className = "product-description";
  description.textContent = product.description;

  const colors = document.createElement("div");
  colors.className = "product-colors";

  product.colors.forEach(color => {
    const dot = document.createElement("span");
    dot.className = "color-dot";
    dot.title = color;

    const colorMap = {
      Black:"#171717",
      White:"#eeeeee",
      Blue:"#4977ba",
      Silver:"#bfc4c9",
      Gray:"#777777",
      Violet:"#9272b6",
      Green:"#64846a",
      Cream:"#e8ddc9",
      Yellow:"#d9c65a"
    };

    dot.style.background = colorMap[color] || "#aaa";
    colors.appendChild(dot);
  });

  const storage = document.createElement("p");
  storage.className = "product-storage";
  storage.textContent = "Xotira: " + product.storage.map(x => x >= 1024 ? "1 TB" : x + " GB").join(" / ");

  const price = document.createElement("div");
  price.className = "product-price";
  price.textContent = money(product.price);

  const buttons = document.createElement("div");
  buttons.className = "product-buttons";

  const details = document.createElement("button");
  details.className = "details-btn";
  details.textContent = "Batafsil";
  details.addEventListener("click", () => openProduct(product.id));

  const buy = document.createElement("button");
  buy.className = "buy-btn";
  buy.textContent = "Xarid qilish";
  buy.addEventListener("click", () => openProduct(product.id));

  buttons.append(details, buy);
  info.append(title, description, colors, storage, price, buttons);
  card.append(imageBox, info);

  return card;
}

/* RENDER PRODUCTS */

function renderProducts(list = products) {
  ["S","Z","A","M"].forEach(series => {
    const grid = $("grid-" + series);
    grid.replaceChildren();

    list.filter(product => product.series === series)
      .forEach(product => grid.appendChild(createProductCard(product)));

    const section = grid.closest(".product-section");
    section.hidden = !list.some(product => product.series === series);
  });

  $("resultCount").textContent = list.length + " ta mahsulot";
  $("emptyState").style.display = list.length ? "none" : "block";
}

/* FILTERS AND SEARCH */

function filterProducts() {
  const query = $("catalogSearch").value.toLowerCase().trim();
  const series = $("seriesFilter").value;
  const color = $("colorFilter").value;
  const storage = $("storageFilter").value;
  const sort = $("sortFilter").value;

  let filtered = products.filter(product => {
    const matchesText = (
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.colors.some(c => c.toLowerCase().includes(query)) ||
      product.series.toLowerCase().includes(query) ||
      product.storage.some(s => String(s).includes(query))
    );

    const matchesSeries = series === "all" || product.series === series;
    const matchesColor = color === "all" || product.colors.includes(color);
    const matchesStorage = storage === "all" ||
      product.storage.includes(Number(storage));

    return matchesText && matchesSeries && matchesColor && matchesStorage;
  });

  if (sort === "low") filtered.sort((a,b) => a.price-b.price);
  if (sort === "high") filtered.sort((a,b) => b.price-a.price);
  if (sort === "name") filtered.sort((a,b) => a.name.localeCompare(b.name));

  renderProducts(filtered);
}

["catalogSearch","seriesFilter","colorFilter","storageFilter","sortFilter"]
  .forEach(id => $(id).addEventListener("input", filterProducts));

$("searchInput").addEventListener("input", event => {
  $("catalogSearch").value = event.target.value;
  filterProducts();
});

$("resetFilters").addEventListener("click", () => {
  $("catalogSearch").value = "";
  $("searchInput").value = "";
  $("seriesFilter").value = "all";
  $("colorFilter").value = "all";
  $("storageFilter").value = "all";
  $("sortFilter").value = "default";
  renderProducts();
});

/* SEARCH PANEL */

$("searchToggle").addEventListener("click", () => {
  $("searchPanel").classList.toggle("open");
  if ($("searchPanel").classList.contains("open")) {
    $("searchInput").focus();
  }
});

$("searchClose").addEventListener("click", () => {
  $("searchPanel").classList.remove("open");
});

/* CAROUSEL */

const slides = [...document.querySelectorAll(".hero-slide")];

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide,i) => {
    slide.classList.toggle("active", i === currentSlide);
  });

  document.querySelectorAll(".slider-dots button").forEach((dot,i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

function createDots() {
  const dots = $("sliderDots");
  dots.replaceChildren();

  slides.forEach((slide,index) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", "Slide " + (index+1));
    dot.addEventListener("click", () => {
      showSlide(index);
      startCarousel();
    });
    dots.appendChild(dot);
  });
}

function startCarousel() {
  clearInterval(slideInterval);
  slideInterval = setInterval(() => showSlide(currentSlide+1), 5000);
}

$("nextSlide").addEventListener("click", () => {
  showSlide(currentSlide+1);
  startCarousel();
});

$("prevSlide").addEventListener("click", () => {
  showSlide(currentSlide-1);
  startCarousel();
});

createDots();
showSlide(0);
startCarousel();

/* PRODUCT DETAIL */

function openProduct(id) {
  activeProduct = products.find(product => product.id === id);
  if (!activeProduct) return;

  const product = activeProduct;
  const content = $("productModalContent");
  content.replaceChildren();

  const layout = document.createElement("div");
  layout.className = "detail-layout";

  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name;
  img.onerror = () => imageFallback(img);

  const info = document.createElement("div");

  const title = document.createElement("h2");
  title.textContent = product.name;

  const desc = document.createElement("p");
  desc.textContent = product.description;

  const price = document.createElement("div");
  price.className = "detail-price";
  price.textContent = money(product.price);

  const colorLabel = document.createElement("label");
  colorLabel.textContent = "Rangni tanlang";

  const colorSelect = document.createElement("select");
  colorSelect.className = "order-select";
  colorSelect.id = "orderColor";

  product.colors.forEach(color => {
    const option = document.createElement("option");
    option.value = color;
    option.textContent = color;
    colorSelect.appendChild(option);
  });

  const storageLabel = document.createElement("label");
  storageLabel.textContent = "Xotira hajmini tanlang";

  const storageSelect = document.createElement("select");
  storageSelect.className = "order-select";
  storageSelect.id = "orderStorage";

  product.storage.forEach(storage => {
    const option = document.createElement("option");
    option.value = storage;
    option.textContent = storage >= 1024 ? "1 TB" : storage + " GB";
    storageSelect.appendChild(option);
  });

  const actions = document.createElement("div");
  actions.className = "order-actions";

  const add = document.createElement("button");
  add.className = "primary-btn full-btn";
  add.textContent = "Savatchaga qo‘shish";
  add.addEventListener("click", () => {
    addToCart(product.id, colorSelect.value, Number(storageSelect.value));
    closeModal("productModal");
  });

  const telegram = document.createElement("a");
  telegram.className = "telegram-btn";
  telegram.href = "#";
  telegram.textContent = "Telegram orqali buyurtma berish";

  telegram.addEventListener("click", event => {
    event.preventDefault();
    sendTelegramOrder(product, colorSelect.value, Number(storageSelect.value));
  });

  actions.append(add, telegram);

  info.append(title, desc, price, colorLabel, colorSelect,
    storageLabel, storageSelect, actions);

  layout.append(img, info);
  content.appendChild(layout);

  openModal("productModal");
}

/* TELEGRAM ORDER */

function sendTelegramOrder(product, color, storage) {
  const message =
    "Assalomu alaykum! Samsung Store orqali buyurtma bermoqchiman.\n\n" +
    "Mahsulot: " + product.name + "\n" +
    "Rang: " + color + "\n" +
    "Xotira: " + (storage >= 1024 ? "1 TB" : storage + " GB") + "\n" +
    "Narxi: " + money(product.price) + "\n\n" +
    "Iltimos, buyurtmam haqida ma'lumot bering.";

  const url = TELEGRAM_URL + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank", "noopener,noreferrer");
}

/* CART */

function addToCart(id, color, storage) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item =>
    item.id === id && item.color === color && item.storage === storage
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id,
      color,
      storage,
      quantity:1
    });
  }

  saveCart();
  renderCart();
  openCart();
}

function removeFromCart(index) {
  cart.splice(index,1);
  saveCart();
  renderCart();
}

function changeQuantity(index, amount) {
  if (!cart[index]) return;
  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index,1);
  }

  saveCart();
  renderCart();
}

function renderCart() {
  const container = $("cartItems");
  container.replaceChildren();

  let total = 0;
  let count = 0;

  if (!cart.length) {
    const empty = document.createElement("div");
    empty.className = "cart-empty";
    empty.textContent = "Savatchangiz hozircha bo‘sh.";
    container.appendChild(empty);
  }

  cart.forEach((item,index) => {
    const product = products.find(p => p.id === item.id);
    if (!product) return;

    total += product.price * item.quantity;
    count += item.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.onerror = () => imageFallback(img);

    const info = document.createElement("div");

    const title = document.createElement("h4");
    title.textContent = product.name;

    const details = document.createElement("p");
    details.textContent = item.color + " • " +
      (item.storage >= 1024 ? "1 TB" : item.storage + " GB");

    const price = document.createElement("p");
    price.textContent = money(product.price * item.quantity);

    const quantity = document.createElement("div");
    quantity.className = "cart-quantity";

    const minus = document.createElement("button");
    minus.textContent = "−";
    minus.addEventListener("click", () => changeQuantity(index,-1));

    const number = document.createElement("span");
    number.textContent = item.quantity;

    const plus = document.createElement("button");
    plus.textContent = "+";
    plus.addEventListener("click", () => changeQuantity(index,1));

    quantity.append(minus,number,plus);
    info.append(title,details,price,quantity);

    const remove = document.createElement("button");
    remove.className = "remove-item";
    remove.textContent = "✕";
    remove.setAttribute("aria-label", "Mahsulotni o‘chirish");
    remove.addEventListener("click", () => removeFromCart(index));

    row.append(img,info,remove);
    container.appendChild(row);
  });

  $("cartCount").textContent = count;
  $("cartTotal").textContent = money(total);
}

function openCart() {
  $("cartDrawer").classList.add("open");
  $("cartOverlay").classList.add("show");
}

function closeCart() {
  $("cartDrawer").classList.remove("open");
  $("cartOverlay").classList.remove("show");
}

$("cartToggle").addEventListener("click", openCart);
$("cartClose").addEventListener("click", closeCart);
$("cartOverlay").addEventListener("click", closeCart);

$("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    alert("Savatchangiz bo‘sh!");
    return;
  }

  const lines = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return product.name + " | " + item.color + " | " +
      item.storage + " GB | " + item.quantity + " dona";
  });

  const total = cart.reduce((sum,item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  },0);

  const message =
    "Assalomu alaykum! Samsung Store buyurtmasi:\n\n" +
    lines.join("\n") + "\n\nJami: " + money(total);

  window.open(
    TELEGRAM_URL + "?text=" + encodeURIComponent(message),
    "_blank",
    "noopener,noreferrer"
  );
});

/* MODALS */

function openModal(id) {
  $(id).classList.add("show");
  document.body.classList.add("modal-open");
}

function closeModal(id) {
  $(id).classList.remove("show");

  if (!document.querySelector(".modal-overlay.show")) {
    document.body.classList.remove("modal-open");
  }
}

$("productModalClose").addEventListener("click", () => closeModal("productModal"));
$("profileClose").addEventListener("click", () => closeModal("profileModal"));

document.querySelectorAll(".modal-overlay").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeModal(modal.id);
    }
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal-overlay.show").forEach(modal => {
      closeModal(modal.id);
    });
    closeCart();
  }
});

/* PROFILE - DEMO AUTHENTICATION */

function renderProfile() {
  const user = JSON.parse(localStorage.getItem("samsungUser") || "null");

  $("profileForm").hidden = !!user;
  $("profileInfo").hidden = !user;

  if (user) {
    $("savedName").textContent = user.name;
    $("savedPhone").textContent = user.phone;
  }
}

$("profileToggle").addEventListener("click", () => {
  renderProfile();
  openModal("profileModal");
});

$("registerBtn").addEventListener("click", () => {
  const name = $("userName").value.trim();
  const phone = $("userPhone").value.trim();

  if (name.length < 2) {
    alert("Iltimos, ismingizni to‘g‘ri kiriting.");
    return;
  }

  if (!/^\+?[0-9\s()-]{9,18}$/.test(phone)) {
    alert("Telefon raqamini to‘g‘ri kiriting.");
    return;
  }

  localStorage.setItem("samsungUser", JSON.stringify({name,phone}));

  renderProfile();
  alert("Demo profil muvaffaqiyatli yaratildi!");
});

$("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("samsungUser");
  renderProfile();
});

/* MOBILE MENU */

$("menuToggle").addEventListener("click", () => {
  $("navLinks").classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    $("navLinks").classList.remove("open");
  });
});

/* HEADER SCROLL EFFECT */

window.addEventListener("scroll", () => {
  $("header").style.boxShadow = window.scrollY > 30
    ? "0 5px 25px rgba(0,0,0,.07)"
    : "none";
});

/* INITIALIZATION */

function initializeStore() {
  const savedTheme = localStorage.getItem("samsungTheme") || "light";
  const savedLanguage = localStorage.getItem("samsungLanguage") || "uz";

  setTheme(savedTheme);
  setLanguage(savedLanguage);

  renderProducts();
  renderCart();
  renderProfile();

  $("intro").addEventListener("animationend", event => {
    if (event.animationName === "introExit") {
      $("intro").remove();
    }
  });
}

initializeStore();
