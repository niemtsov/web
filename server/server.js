const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Дозволяємо CORS
app.use(cors());

// Для парсингу JSON (fetch відправляє Content-Type: application/json)
app.use(express.json());

// Підключення статичних файлів фронтенду
app.use(express.static(path.join(__dirname, "../")));

// Маршрут для форми зворотного зв'язку
app.post("/api/contact", (req, res) => {
  console.log("Отримано контактні дані:", req.body); // Для перевірки у консоль
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res
      .status(400)
      .json({ success: false, message: "Будь ласка, заповніть всі поля!" });
  }

  // Зберігаємо у файл
  const data = `---\n${new Date().toISOString()}\n${name} | ${email}\n${message}\n`;
  fs.appendFileSync("contact_messages.txt", data);

  // Відповідь клієнту
  res.json({ success: true, message: "Повідомлення надіслано!" });
});

// Маршрут для оформлення замовлення
app.post("/api/order", (req, res) => {
  console.log("Отримано замовлення:", req.body);
  const { name, email, cart, fullName, phone, city, npBranch } = req.body;

  if (!name || !email || !cart || cart.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Заповніть усі обов'язкові поля та додайте товари до кошика!",
    });
  }

  let entry = `${new Date().toISOString()}\n${name} | ${email}\n`;

  // Якщо є фізичні поля — додаємо їх
  if (fullName || phone || city || npBranch) {
    entry += `ПІБ: ${fullName || "-"}\nТелефон: ${phone || "-"}\nМісто: ${
      city || "-"
    }\nВідділення: ${npBranch || "-"}\n`;
  }

  entry += "Замовлені товари:\n";
  cart.forEach((item) => {
    const qty = item.quantity || 1;
    const title =
      item.type === "electronic" || item.type === "physical"
        ? `Збірка «${item.title}»`
        : item.title;
    entry += `- ${title} ×${qty} (${item.price} грн)\n`;
  });

  entry += "---\n";

  // Зберігаємо у файл
  try {
    fs.appendFileSync("orders.txt", entry);
    res.json({ success: true, message: "Замовлення успішно оформлено!" });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ success: false, message: "Помилка при збереженні замовлення." });
  }
});
// Старт сервера
app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});
