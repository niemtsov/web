// Отримати кошик з localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Зберегти кошик у localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Показати повідомлення
function showCartNotification(message) {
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

function addToCart(item, btn = null) {
  const cart = getCart();

  // Якщо це колекція (має type)
  if (item.type) {
    if (item.type === "electronic") {
      const exists = cart.find(
        (c) => c.id === item.id && c.type === "electronic"
      );

      if (exists) {
        if (btn) window.location.href = "cart.html";
        return;
      }

      cart.push({
        id: item.id,
        title: item.title,
        type: "electronic",
        price: item.price,
        quantity: 1,
        cover_image: item.cover_image || "/img/default_collection.png",
      });

      saveCart(cart);

      showCartNotification(`«${item.title}» (електронна) додана в кошик!`);

      if (btn) {
        btn.textContent = "Перейти до кошика";
        btn.dataset.added = "true";
      }

      renderCart();
      return;
    }

    if (item.type === "physical") {
      const existing = cart.find(
        (c) => c.id === item.id && c.type === "physical"
      );

      if (existing) {
        existing.quantity += item.quantity;
      } else {
        cart.push({
          id: item.id,
          title: item.title,
          type: "physical",
          price: item.price,
          quantity: item.quantity,
          cover_image: item.cover_image || "/img/default_collection.png",
        });
      }

      saveCart(cart);

      showCartNotification(`«${item.title}» ×${item.quantity} додано в кошик!`);

      if (btn) {
        btn.textContent = "Перейти до кошика";
        btn.dataset.added = "true";
      }

      renderCart();
      return;
    }
  }

  const existing = cart.find((c) => c.id === item.id);

  if (!existing) {
    cart.push({
      id: item.id,
      title: item.title,
      price: Number(item.price),
      cover_image: item.cover_image,
    });

    saveCart(cart);
    showCartNotification(`«${item.title}» додано до кошика!`);

    if (btn) {
      btn.textContent = "Перейти до кошика";
      btn.dataset.added = "true";
    }
  } else {
    if (btn) window.location.href = "cart.html";
  }

  renderCart();
}

// Видалити товар з кошика
function removeFromCart(id, type) {
  const cart = getCart().filter(
    (item) => !(item.id === id && item.type === type)
  );
  saveCart(cart);
  renderCart();
}

// Розрахунок підсумку
function calculateSummary(cart) {
  let totalAmount = 0;
  let totalQty = 0;

  cart.forEach((item) => {
    const qty = item.type === "physical" ? item.quantity : 1;
    totalAmount += item.price * qty;
    totalQty += qty;
  });

  return { totalAmount, totalQty };
}

// Рендер кошика
function renderCart(cart = null) {
  const cartContainer = document.querySelector(".cart-items");
  const emptyMessage = document.querySelector(".cart-empty");
  const checkoutBtn = document.querySelector(".checkout-btn");
  const summaryBlock = document.querySelector(".cart-summary");
  const cartTitle = document.querySelector(".cart-title");
  if (!cartContainer) return;

  if (!cart) cart = getCart();
  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    if (emptyMessage) emptyMessage.style.display = "block";
    const subtotalEl = document.querySelector(".summary-subtotal");
    const totalEl = document.querySelector(".summary-total");
    const amountEl = document.querySelector(".summary-amount");

    if (subtotalEl) subtotalEl.textContent = "0 грн";
    if (totalEl) totalEl.textContent = "0 грн";
    if (amountEl) amountEl.textContent = "0";
    if (checkoutBtn) checkoutBtn.style.display = "none";
    if (summaryBlock) summaryBlock.classList.add("hidden");
    if (cartTitle) cartTitle.style.display = "none";
    return;
  } else {
    if (emptyMessage) emptyMessage.style.display = "none";
    if (summaryBlock) summaryBlock.classList.remove("hidden");
    if (cartTitle) cartTitle.style.display = "block";
  }

  cart.forEach((item) => {
    const card = document.createElement("div");
    card.className = "song-card cart-item";
    card.dataset.id = item.id + "-" + item.type;
    let displayTitle =
      item.type === "electronic" || item.type === "physical"
        ? `Збірка «${item.title}»`
        : item.title;
    // Кнопки +/– тільки для фізичних збірок
    let quantityControls = "";
    if (item.type === "physical") {
      quantityControls = `
      <div class="quantity-controls">
        <button class="qty-btn decrease">-</button>
        <span class="song-quantity">${item.quantity}</span>
        <button class="qty-btn increase">+</button>
      </div>
    `;
    } // Для електронних та нот нічого не виводимо

    card.innerHTML = `
  <img src="${item.cover_image}" alt="${item.title}" class="song-cover">
  <div class="song-info">
    <h3 class="song-title">${displayTitle}</h3>
    <p class="song-price">${item.price} грн</p>
    <div class="song-text">${
      item.text ? item.text.replace(/\n/g, "<br>") : ""
    }</div>
    ${quantityControls}
  </div>
  <button class="remove-item-btn">✕</button>
`;

    // Видалення
    card.querySelector(".remove-item-btn").addEventListener("click", () => {
      removeFromCart(item.id, item.type);
    });

    // Якщо фізична збірка — додаємо функціонал +/–
    if (item.type === "physical") {
      const decreaseBtn = card.querySelector(".qty-btn.decrease");
      const increaseBtn = card.querySelector(".qty-btn.increase");
      const qtyElem = card.querySelector(".song-quantity");

      decreaseBtn.addEventListener("click", () => {
        if (item.quantity > 1) {
          item.quantity--;
          qtyElem.textContent = item.quantity;
          saveCart(cart);
          renderCart(cart);
        }
      });

      increaseBtn.addEventListener("click", () => {
        item.quantity++;
        qtyElem.textContent = item.quantity;
        saveCart(cart);
        renderCart(cart);
      });
    }

    cartContainer.appendChild(card);
  });

  const summary = calculateSummary(cart);
  const subtotalEl = document.querySelector(".summary-subtotal");
  const totalEl = document.querySelector(".summary-total");
  const amountEl = document.querySelector(".summary-amount");

  if (subtotalEl) subtotalEl.textContent = summary.totalAmount + " грн";
  if (totalEl) totalEl.textContent = summary.totalAmount + " грн";
  if (amountEl) amountEl.textContent = summary.totalQty;

  if (checkoutBtn)
    checkoutBtn.style.display = cart.length > 0 ? "block" : "none";
}

// Ініціалізація кнопок при завантаженні
document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  const dropdowns = document.querySelectorAll(".dropdown-wrapper");

  dropdowns.forEach((wrapper) => {
    const toggle = wrapper.querySelector(".dropdown-toggle");
    const menu = wrapper.querySelector(".dropdown-menu");
    if (!toggle || !menu) return;

    // відкриття/закриття по кліку на toggle
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      wrapper.classList.toggle("open");
    });

    // закриття при кліку поза wrapper
    document.addEventListener("click", (e) => {
      if (!wrapper.contains(e.target)) {
        wrapper.classList.remove("open");
      }
    });
  });
});
// Код для управління модалкою оформлення замовлення
const checkoutBtn = document.querySelector(".checkout-btn");
const checkoutModal = document.getElementById("checkoutModal");
const closeCheckoutModal = document.getElementById("closeCheckoutModal");

// безпечне отримання елементів форми (можуть бути відсутні)
const checkoutForm = checkoutModal
  ? checkoutModal.querySelector("#checkoutForm")
  : null;
const physicalFields = checkoutModal
  ? checkoutModal.querySelector(".physical-fields")
  : null;
const nameInput = checkoutModal
  ? checkoutModal.querySelector('input[name="name"]')
  : null;
const fullNameInput = checkoutModal
  ? checkoutModal.querySelector('input[name="fullName"]')
  : null;

const nameFieldWrapper = nameInput ? nameInput.closest("label") : null;

// Функція, яка встановлює/знімає required/disabled залежно від того, чи замовлення фізичне
function updateFormForPhysical(isPhysical) {
  if (physicalFields)
    physicalFields.style.display = isPhysical ? "block" : "none";
  if (nameFieldWrapper)
    nameFieldWrapper.style.display = isPhysical ? "none" : "block";

  if (isPhysical) {
    if (fullNameInput) {
      fullNameInput.required = true;
      fullNameInput.disabled = false;
    }

    if (nameInput) {
      nameInput.required = false;
      nameInput.disabled = true;
      nameInput.value = "";
      nameFieldWrapper.style.display = "none";
    }
  } else {
    if (fullNameInput) {
      fullNameInput.required = false;
      fullNameInput.disabled = true;
    }
    if (nameInput) {
      nameInput.required = true;
      nameInput.disabled = false;
      if (nameInput.value === "-") nameInput.value = "";
      nameFieldWrapper.style.display = "block";
    }
  }
}

if (checkoutBtn && checkoutModal) {
  checkoutBtn.addEventListener("click", () => {
    const cart = getCart();
    const hasPhysical = cart.some((item) => item.type === "physical");

    // Показуємо модалку
    checkoutModal.style.display = "flex";

    // Оновлюємо форму згідно з наявністю фізичних товарів
    updateFormForPhysical(hasPhysical);

    if (hasPhysical && fullNameInput) {
      fullNameInput.focus();
    } else if (nameInput) {
      nameInput.focus();
    }
  });
}

// Закриття модалки
if (closeCheckoutModal && checkoutModal) {
  closeCheckoutModal.addEventListener("click", () => {
    checkoutModal.style.display = "none";
  });
}

window.addEventListener("click", (e) => {
  if (checkoutModal && e.target === checkoutModal) {
    checkoutModal.style.display = "none";
  }
});

window.addEventListener("load", () => {
  try {
    const cart = getCart();
    const hasPhysical = cart.some((item) => item.type === "physical");
    updateFormForPhysical(hasPhysical);
  } catch (err) {
    console.warn("updateFormForPhysical skipped:", err);
  }
});
window.getCart = getCart;
window.showCartNotification = showCartNotification;
window.renderCart = renderCart;
