document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const contactModal = document.getElementById("contactModal");

  if (!contactForm) return;

  // Функція нотифікацій
  function showContactNotification(message, type = "success") {
    const notification = document.createElement("div");
    notification.className = "cart-notification";
    if (type === "error") notification.style.background = "#1b4332";
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.classList.add("show"), 10);

    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => notification.remove(), 300);
    }, 2000);
  }

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const { contactName, contactEmail, contactMessage } = contactForm.elements;

    const formData = {
      name: contactName.value.trim(),
      email: contactEmail.value.trim(),
      message: contactMessage.value.trim(),
    };

    const nameRegex = /^[A-Za-zА-Яа-яІіЇїЄєҐґ\s'-]{2,}$/;
    const emailRegex = /^\S+@\S+\.\S+$/;

    if (!nameRegex.test(formData.name)) {
      showContactNotification("Введіть коректне ім'я.", "error");
      return;
    }

    if (!emailRegex.test(formData.email)) {
      showContactNotification("Введіть коректний email.", "error");
      return;
    }

    if (formData.message.length < 10) {
      showContactNotification(
        "Повідомлення має містити мінімум 10 символів.",
        "error"
      );
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        showContactNotification(result.message, "success");
        contactForm.reset();
        contactModal.style.display = "none";
      } else {
        showContactNotification(result.message, "error");
      }
    } catch (error) {
      showContactNotification("Помилка з'єднання з сервером", "error");
      console.error("Помилка fetch:", error);
    }
  });
});
