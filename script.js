const menuItems = [
  {
    name: "اسپرسو",
    description: "شات قهوهٔ غلیظ با دانهٔ تازه‌برشت",
    category: "hot",
    categoryLabel: "قهوه گرم",
    price: 95000,
    badge: "کلاسیک"
  },
  {
    name: "لاته دارچین",
    description: "اسپرسو، شیر بخارداده‌شده و عطر دارچین",
    category: "hot",
    categoryLabel: "قهوه گرم",
    price: 165000,
    badge: "پیشنهاد ما"
  },
  {
    name: "کاپوچینو",
    description: "اسپرسو با شیر و فوم نرم",
    category: "hot",
    categoryLabel: "قهوه گرم",
    price: 155000,
    badge: ""
  },
  {
    name: "آیس لاته",
    description: "اسپرسو و شیر خنک با یخ",
    category: "cold",
    categoryLabel: "نوشیدنی سرد",
    price: 175000,
    badge: "محبوب"
  },
  {
    name: "کولدبرو",
    description: "قهوهٔ دم‌سرد با طعمی نرم و متعادل",
    category: "cold",
    categoryLabel: "نوشیدنی سرد",
    price: 185000,
    badge: "تازه"
  },
  {
    name: "لیموناد خانگی",
    description: "لیمو، نعناع تازه و کمی شیرینی",
    category: "cold",
    categoryLabel: "نوشیدنی سرد",
    price: 145000,
    badge: ""
  },
  {
    name: "کیک هویج",
    description: "کیک نرم با گردو و ادویهٔ ملایم",
    category: "sweet",
    categoryLabel: "شیرینی",
    price: 135000,
    badge: "روزانه"
  },
  {
    name: "کوکی شکلاتی",
    description: "کوکی تازه با تکه‌های شکلات",
    category: "sweet",
    categoryLabel: "شیرینی",
    price: 95000,
    badge: ""
  },
  {
    name: "کروسان کره‌ای",
    description: "خمیر لایه‌ای، برشته و تازه",
    category: "sweet",
    categoryLabel: "شیرینی",
    price: 120000,
    badge: "تازه"
  }
];

const menuGrid = document.querySelector("#menuGrid");
const searchInput = document.querySelector("#menuSearch");
const emptyMessage = document.querySelector("#emptyMessage");
const filterButtons = document.querySelectorAll(".filter-button");

let activeCategory = "all";

function formatPrice(price) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

function renderMenu() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("fa-IR");

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;

    const searchableText = `${item.name} ${item.description} ${item.categoryLabel}`
      .toLocaleLowerCase("fa-IR");

    return matchesCategory && searchableText.includes(searchTerm);
  });

  menuGrid.innerHTML = filteredItems.map((item) => `
    <article class="menu-card">
      <div class="menu-card-top">
        <span class="menu-category">${item.categoryLabel}</span>
        ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ""}
      </div>

      <div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
      </div>

      <div class="menu-card-bottom">
        <span class="menu-price">
          ${formatPrice(item.price)}
          <span class="menu-unit">تومان</span>
        </span>
        <span class="menu-plus" aria-hidden="true">+</span>
      </div>
    </article>
  `).join("");

  emptyMessage.hidden = filteredItems.length !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    renderMenu();
  });
});

searchInput.addEventListener("input", renderMenu);

renderMenu();
