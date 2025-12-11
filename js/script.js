(function () {
  const container = document.getElementById("reviewsContainer");
  const leftBtn = document.getElementById("leftBtn");
  const rightBtn = document.getElementById("rightBtn");

  if (!container || !leftBtn || !rightBtn) return;

  let isScrolling = false; // блокування під час анімації

  function getBlockWidth() {
    const firstBlock = container.querySelector(".review");
    if (!firstBlock) return 0;
    const gap = parseInt(getComputedStyle(container).gap) || 0;
    return firstBlock.offsetWidth + gap;
  }

  function scrollOneBlock() {
    if (isScrolling) return; // не починаємо нову анімацію, поки попередня не завершилась
    const blockWidth = getBlockWidth();
    if (!blockWidth) return;

    isScrolling = true;
    container.scrollBy({ left: blockWidth, behavior: "smooth" });

    // після завершення прокрутки переносимо перший елемент у кінець
    setTimeout(() => {
      container.appendChild(container.firstElementChild);
      container.scrollLeft -= blockWidth;
      isScrolling = false;
    }, 500); // трохи більше за smooth duration
  }

  function scrollOneBlockLeft() {
    if (isScrolling) return;
    const blockWidth = getBlockWidth();
    if (!blockWidth) return;

    isScrolling = true;
    // переносимо останній елемент на початок
    container.insertBefore(
      container.lastElementChild,
      container.firstElementChild
    );
    container.scrollLeft += blockWidth;

    // плавна прокрутка до початку
    container.scrollBy({ left: -blockWidth, behavior: "smooth" });

    setTimeout(() => {
      isScrolling = false;
    }, 500);
  }

  // кліки на кнопки
  rightBtn.addEventListener("click", (e) => {
    e.preventDefault();
    stopAuto();
    scrollOneBlock();
  });

  leftBtn.addEventListener("click", (e) => {
    e.preventDefault();
    stopAuto();
    scrollOneBlockLeft();
  });
})();
const contactBtn = document.getElementById("contactBtn");
const contactModal = document.getElementById("contactModal");
const closeModal = document.getElementById("closeModal");

if (contactBtn && contactModal) {
  contactBtn.addEventListener("click", () => {
    contactModal.style.display = "flex";
  });
}

if (closeModal && contactModal) {
  closeModal.addEventListener("click", () => {
    contactModal.style.display = "none";
  });
}

if (contactModal) {
  window.addEventListener("click", (e) => {
    if (e.target === contactModal) {
      contactModal.style.display = "none";
    }
  });
}

document.querySelectorAll(".filter-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const options = toggle.nextElementSibling;
    options.style.display =
      options.style.display === "block" ? "none" : "block";
  });
});
// Глобальні функції
function normalizeText(str) {
  if (!str) return "";
  const n = str.normalize ? str.normalize("NFC") : str;
  return n
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Глобальна функція фільтрації
function applyFilters() {
  const searchInput = document.querySelector(".catalog-search input");
  const authorFilters = document.querySelectorAll("input[name='author']");
  const countryFilters = document.querySelectorAll("input[name='country']");
  const cards = document.querySelectorAll(".sheet-card");

  const searchText = normalizeText(searchInput?.value || "");
  const searchWords = searchText ? searchText.split(" ") : [];

  const selectedAuthors = [...authorFilters]
    .filter((c) => c.checked)
    .map((c) => normalizeText(c.value));

  const selectedCountries = [...countryFilters]
    .filter((c) => c.checked)
    .map((c) => normalizeText(c.value));

  cards.forEach((card) => {
    const cardCountry = normalizeText(card.dataset.country);
    const cardTitle = normalizeText(card.dataset.title);
    const rawAuthors = card.dataset.author.split("|");
    const cardAuthors = rawAuthors.map((a) => normalizeText(a));

    let visible = true;

    if (selectedAuthors.length) {
      const matchesAuthor = cardAuthors.some((a) =>
        selectedAuthors.includes(a)
      );
      if (!matchesAuthor) visible = false;
    }

    if (selectedCountries.length && !selectedCountries.includes(cardCountry)) {
      visible = false;
    }

    if (searchWords.length) {
      const allMatch = searchWords.every((w) => w && cardTitle.includes(w));
      if (!allMatch) visible = false;
    }

    card.style.display = visible ? "" : "none";
  });
}
// Функція сортування авторів за алфавітом
function sortAuthorsAlphabetically() {
  const authorContainer = document.querySelector(
    ".filter-group .filter-options"
  );
  if (!authorContainer) return;

  const labels = [...authorContainer.querySelectorAll("label")];

  // Сортуємо за алфавітом
  labels.sort((a, b) =>
    a.textContent
      .trim()
      .toLowerCase()
      .localeCompare(b.textContent.trim().toLowerCase())
  );

  // Зберігаємо індекс для повернення unchecked на своє місце
  labels.forEach((label, index) => (label.dataset.alphaIndex = index));

  // Вставляємо у контейнер
  labels.forEach((label) => authorContainer.appendChild(label));
}

// Функція підняття вибраних чекбоксів
function moveCheckedUp(scrollToTop = false) {
  const authorContainer = document.querySelector(
    ".filter-group .filter-options"
  );
  if (!authorContainer) return;

  const labels = [...authorContainer.querySelectorAll("label")];

  const checked = labels.filter(
    (label) => label.querySelector("input").checked
  );
  const unchecked = labels
    .filter((label) => !label.querySelector("input").checked)
    .sort((a, b) => a.dataset.alphaIndex - b.dataset.alphaIndex); // повертаємо на місце за алфавітом

  [...checked, ...unchecked].forEach((label) =>
    authorContainer.appendChild(label)
  );

  if (scrollToTop) window.scrollTo({ top: 0, behavior: "smooth" });
}

// Функція сортування пісень
let originalCardsOrder = []; // глобально зберігаємо порядок при завантаженні

function sortSongs(order = "original", scrollToTop = false) {
  const container = document.querySelector(".catalog-items");
  if (!container) return;

  // якщо ще не зберігли порядок, зберігаємо зараз
  if (originalCardsOrder.length === 0) {
    originalCardsOrder = [...container.querySelectorAll(".sheet-card")];
  }

  let sorted;
  switch (order) {
    case "newest":
      sorted = [...originalCardsOrder].reverse(); // завжди від початкового
      break;
    case "alphabet":
      sorted = [...container.querySelectorAll(".sheet-card")].sort((a, b) => {
        const titleA =
          a.querySelector("h3")?.textContent.trim().toLowerCase() || "";
        const titleB =
          b.querySelector("h3")?.textContent.trim().toLowerCase() || "";
        return titleA.localeCompare(titleB);
      });
      break;
    case "original":
    default:
      sorted = [...originalCardsOrder]; // завжди початковий порядок
  }

  sorted.forEach((card) => container.appendChild(card));

  if (scrollToTop) window.scrollTo({ top: 0, behavior: "smooth" });
} // Збереження та отримання розміру
function storeFontSizes(sizes) {
  const obj = {};
  sizes.forEach((size, el) => {
    const id = el.dataset.fontId;
    obj[id] = size;
  });
  localStorage.setItem("siteFontSizes", JSON.stringify(obj));
}

// Елементи для зміни
const elementsToResize = document.querySelectorAll(
  "p, a, h1, h2, h3, h4, h5, h6, div, button, label, select, input"
);

// Збереження початкових розмірів та унікальних I
const originalSizes = new Map();
elementsToResize.forEach((el, index) => {
  el.dataset.fontId = "el" + index; // унікальний id для localStorage
  originalSizes.set(el, parseFloat(getComputedStyle(el).fontSize));
});

// Крок зміни
const step = 1;

// Обробник клавіш
document.addEventListener("keydown", (e) => {
  const active = document.activeElement;
  const isTyping =
    active &&
    (active.tagName === "INPUT" ||
      active.tagName === "TEXTAREA" ||
      active.tagName === "SELECT" ||
      active.isContentEditable);
  if (isTyping) return;

  if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    e.preventDefault();
    elementsToResize.forEach((el) => {
      // беремо поточний розмір без застосування localStorage
      const current = parseFloat(getComputedStyle(el).fontSize);
      const newSize = e.key === "ArrowUp" ? current + step : current - step;
      el.style.fontSize = newSize + "px";
      console.log(el.tagName, "поточний:", current, "новий:", newSize);
    });
    // Зберігаємо поточні розміри після зміни
    const currentSizes = new Map();
    elementsToResize.forEach((el) =>
      currentSizes.set(el, parseFloat(getComputedStyle(el).fontSize))
    );
    storeFontSizes(currentSizes);
  }

  // Ctrl+0 або Cmd+0 для скидання до початкових
  if (e.key === "0" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    elementsToResize.forEach((el) => {
      const original = originalSizes.get(el);
      el.style.fontSize = original + "px";
      console.log(el.tagName, "скинуто до початкового:", original);
    });
    // Зберігаємо початкові розміри
    storeFontSizes(originalSizes);
  }
});

// DOMContentLoaded
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.querySelector(".catalog-search input");
  const authorFilters = document.querySelectorAll("input[name='author']");
  const countryFilters = document.querySelectorAll("input[name='country']");
  const authorSelect = document.getElementById("author-sort");
  const authorContainer = document.querySelector(
    ".filter-group .filter-options"
  );
  const catalogContainer = document.querySelector(".catalog-items");

  // Прив'язка обробників
  searchInput?.addEventListener("input", applyFilters);
  authorFilters.forEach((f) => f.addEventListener("change", applyFilters));
  countryFilters.forEach((f) => f.addEventListener("change", applyFilters));

  // URL параметр авторів
  const urlParams = new URLSearchParams(window.location.search);
  const authorParamRaw = urlParams.get("author");
  if (authorParamRaw) {
    const authorParam = normalizeText(decodeURIComponent(authorParamRaw));
    let matched = false;

    authorFilters.forEach((input) => {
      if (normalizeText(input.value) === authorParam) {
        input.checked = true;
        matched = true;
      }
    });

    if (!matched) {
      authorFilters.forEach((input) => {
        const label =
          input.closest("label") ||
          document.querySelector(`label[for="${input.id}"]`);
        const labelText = normalizeText(label?.textContent || "");
        if (labelText.includes(authorParam)) {
          input.checked = true;
          matched = true;
        }
      });
    }

    if (matched) applyFilters();
  }

  // Початковий прогін фільтрів
  applyFilters();

  // Сортування пісень
  // Зберігаємо початковий порядок карток
  let originalCardsOrder = [];
  if (catalogContainer) {
    originalCardsOrder = [...catalogContainer.querySelectorAll(".sheet-card")];
  }

  // Перший виклик сортування
  if (authorSelect) {
    sortSongs(authorSelect.value || "original");

    // При зміні select
    authorSelect.addEventListener("change", () => {
      sortSongs(authorSelect.value, true);
    });
  }

  // При зміні будь-якого чекбоксу (щоб можна було відновити порядок)
  catalogContainer?.addEventListener("change", () => {
    setTimeout(() => sortSongs(authorSelect?.value || "original", true), 0);
  });

  // Сортуємо за алфавітом при завантаженні
  sortAuthorsAlphabetically();

  // Піднімаємо відразу вибрані чекбокси
  moveCheckedUp();

  // При зміні чекбоксу піднімаємо вибрані угору
  authorContainer?.addEventListener("change", () => {
    setTimeout(() => moveCheckedUp(true), 0);
  });

  const dropdowns = document.querySelectorAll(".dropdown-wrapper");

  dropdowns.forEach((wrapper) => {
    const toggle = wrapper.querySelector(".dropdown-toggle");
    const menu = wrapper.querySelector(".dropdown-menu");

    toggle.addEventListener("click", (e) => {
      e.stopPropagation(); // щоб клік не спрацьовував на документ
      const isVisible = menu.style.display === "flex";
      menu.style.display = isVisible ? "none" : "flex";
    });

    // закриття при кліку поза меню
    document.addEventListener("click", () => {
      menu.style.display = "none";
    });
  });
  const checkoutForm = document.getElementById("checkoutForm");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", async (e) => {
      e.preventDefault(); // блокування стандартного сабміту

      const nameField = checkoutForm.elements.name;
      const emailField = checkoutForm.elements.email;
      const fullNameField = checkoutForm.elements.fullName;
      const phoneField = checkoutForm.elements.phone;
      const cityField = checkoutForm.elements.city;
      const npBranchField = checkoutForm.elements.npBranch;

      const name = nameField.value.trim();
      const email = emailField.value.trim();
      const fullName = fullNameField.value.trim();
      const phone = phoneField.value.trim();
      const city = cityField.value.trim();
      const npBranch = npBranchField.value.trim();

      console.log("---- Перевірка даних перед валідністю ----");
      console.log("name:", name);
      console.log("email:", email);
      console.log("fullName:", fullName);
      console.log("phone:", phone);
      console.log("city:", city);
      console.log("npBranch:", npBranch);

      const cart = getCart();
      console.log("cart:", cart);

      const nameRegex = /^[A-Za-zА-Яа-яІіЇїЄєҐґ\s'-]{2,}$/;
      const emailRegex = /^\S+@\S+\.\S+$/;

      const phoneRegex = /^(\+?380\d{9}|0\d{9})$/;
      const cityRegex = /^[A-Za-zА-Яа-яІіЇїЄєҐґ\s'-]{2,}$/;
      const branchRegex = /^\d{1,5}$/;

      const physicalFields = document.querySelector(".physical-fields");
      const physicalVisible =
        physicalFields && physicalFields.offsetParent !== null;

      if (!physicalVisible) {
        if (!nameRegex.test(name)) {
          showCartNotification("Введіть коректне ім'я.", "error");
          console.log("Валідація не пройшла: name");
          return;
        }
      } else {
        if (!phoneRegex.test(phone)) {
          showCartNotification(
            "Введіть коректний номер телефону (0XXXXXXXXX або +380XXXXXXXXX).",
            "error"
          );
          console.log("Валідація не пройшла: phone");
          return;
        }
        if (!cityRegex.test(city)) {
          showCartNotification("Введіть коректну назву міста.", "error");
          console.log("Валідація не пройшла: city");
          return;
        }
        if (!branchRegex.test(npBranch)) {
          showCartNotification(
            "Номер відділення має містити тільки цифри.",
            "error"
          );
          console.log("Валідація не пройшла: npBranch");
          return;
        }
      }

      if (!emailRegex.test(email)) {
        showCartNotification("Введіть коректний email.", "error");
        console.log("Валідація не пройшла: email");
        return;
      }

      if (!cart || !cart.length) {
        showCartNotification(
          "Додайте товари до кошика перед оформленням.",
          "error"
        );
        console.log("Валідація не пройшла: порожній кошик");
        return;
      }

      const formData = {
        name: !nameField.disabled ? name : fullName, // <--- тут
        email,
        fullName: !fullNameField.disabled ? fullName : "",
        phone: !phoneField.disabled ? phone : "",
        city: !cityField.disabled ? city : "",
        npBranch: !npBranchField.disabled ? npBranch : "",
        cart,
      };

      console.log("---- Дані для відправки на сервер ----");
      console.log(formData);

      try {
        const response = await fetch("http://localhost:3000/api/order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        const data = await response.json();

        console.log("---- Відповідь сервера ----");
        console.log("HTTP статус:", response.status);
        console.log("data:", data);

        if (!response.ok) {
          throw new Error(data.message || "Помилка при надсиланні замовлення");
        }

        if (data.success) {
          showCartNotification("Замовлення успішно оформлено!");
          checkoutForm.reset();
          document.getElementById("checkoutModal").style.display = "none";
          localStorage.removeItem("cart");
          renderCart();
        } else {
          showCartNotification(
            data.message || "Помилка при оформленні замовлення",
            "error"
          );
        }
      } catch (err) {
        console.error("Помилка fetch:", err);
        showCartNotification(
          err.message || "Помилка при надсиланні замовлення",
          "error"
        );
      }
    });
  }

  const filterBtn = document.createElement("button");
  filterBtn.textContent = "Фільтри";
  filterBtn.classList.add("catalog-filter-btn");

  const catalogFilters = document.querySelector(".catalog-filters");
  const filtersSidebar = document.querySelector(".filters-sidebar");

  if (catalogFilters && catalogFilters.parentNode && filtersSidebar) {
    const filterBtn = document.createElement("button");
    filterBtn.textContent = "Фільтри";
    filterBtn.classList.add("catalog-filter-btn");

    // Вставляємо кнопку перед каталогом
    catalogFilters.parentNode.insertBefore(filterBtn, catalogFilters);

    // Відкриття фільтрів
    filterBtn.addEventListener("click", () => {
      filtersSidebar.classList.add("open");
      document.body.style.overflow = "hidden"; // блокуємо скрол під час відкриття
    });

    // Закриття при кліку поза контентом
    filtersSidebar.addEventListener("click", (e) => {
      if (e.target === filtersSidebar) {
        filtersSidebar.classList.remove("open");
        document.body.style.overflow = "";
      }
    });

    // Закриття свайпом вліво
    let touchStartX = 0;
    let touchEndX = 0;

    filtersSidebar.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });

    filtersSidebar.addEventListener("touchend", (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe(touchEndX, touchStartX);
    });
  }
  function handleSwipe(touchEndX, touchStartX) {
    const swipeDistance = touchEndX - touchStartX;
    if (swipeDistance < -50) {
      filtersSidebar.classList.remove("open");
      document.body.style.overflow = "";
    }
  }
  const burger = document.getElementById("burger");
  const nav = document.getElementById("mainNav");

  if (!burger || !nav) return;

  burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
  });
});
const navLinks = document.querySelectorAll(
  "#mainNav > a, #mainNav .dropdown-toggle"
);

navLinks.forEach((link) => {
  link.addEventListener("mouseenter", () => {
    link.classList.add("menu-highlight");
  });
  link.addEventListener("mouseleave", () => {
    link.classList.remove("menu-highlight");
  });
});
document.querySelectorAll(".block-image img").forEach((img) => {
  img.onload = () => {
    if (img.naturalWidth > img.naturalHeight) {
      img.classList.add("landscape");
    } else {
      img.classList.add("portrait");
    }
  };
});
document.querySelectorAll(".artist").forEach((el) => {
  el.addEventListener("click", () => {
    const url = el.dataset.url;
    if (url) window.open(url, "_blank");
  });
  const stored = getStoredFontSize();
  if (stored) setFontSize(stored);
});
const emailIcon = document.querySelector(".contact-icon.email");
const emailBlock = document.querySelector(".email-reveal");
const emailInput = document.getElementById("emailInput");
const copyBtn = document.getElementById("copyEmailBtn");

emailIcon.addEventListener("click", () => {
  if (emailBlock.style.opacity == 0 || emailBlock.style.opacity === "") {
    emailBlock.style.display = "flex";
    setTimeout(() => {
      emailBlock.style.pointerEvents = "auto";
      emailBlock.style.opacity = 1;
    }, 10);
  } else {
    emailBlock.style.opacity = 0;
    emailBlock.style.pointerEvents = "none";
    setTimeout(() => {
      emailBlock.style.display = "none";
    }, 400);
  }
});

copyBtn.addEventListener("click", () => {
  emailInput.select();
  emailInput.setSelectionRange(0, 99999);
  document.execCommand("copy");

  showEmailNotification("Email скопійовано!");
});
function showEmailNotification(message) {
  const notification = document.createElement("div");
  notification.className = "cart-notification";
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => notification.classList.add("show"), 10);

  setTimeout(() => {
    notification.classList.remove("show");
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}
function getStoredFontSize() {
  return localStorage.getItem("fontSize") || null;
}
function setFontSize(size) {
  document.documentElement.style.fontSize = size;
  localStorage.setItem("fontSize", size);
}
