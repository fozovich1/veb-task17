const express = require('express');
const fs = require('fs'); // Модуль для роботи з файлами
const path = require('path');
const app = express();

// Дозволяємо CORS (для React)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

app.use(express.json()); // ВАЖЛИВО: дозволяє серверу читати JSON з тіла запиту

// Шлях до файлу data.json
const dataFilePath = path.join(__dirname, 'data.json');

// GET-запит (залишаємо з минулої лаби)
app.get("/api", (req, res) => {
  res.json({ users: ["user1", "user2", "user3"] });
});

// POST-запит для отримання даних з форми
app.post("/api/data", (req, res) => {
  const postData = req.body;
  console.log("Отримано дані від клієнта:", postData);

  // --- САМОСТІЙНЕ ЗАВДАННЯ: Запис у data.json ---
  fs.readFile(dataFilePath, 'utf8', (err, data) => {
    let jsonData = [];
    
    // Якщо файл існує і не порожній, зчитуємо його
    if (!err && data) {
      try {
        jsonData = JSON.parse(data);
      } catch (e) {
        console.error("Помилка парсингу JSON:", e);
      }
    }

    // Додаємо нові дані в кінець масиву
    jsonData.push(postData);

    // Записуємо оновлений масив назад у файл
    fs.writeFile(dataFilePath, JSON.stringify(jsonData, null, 2), (err) => {
      if (err) {
        console.error("Помилка запису у файл:", err);
        return res.status(500).json({ message: "Помилка сервера" });
      }
      res.json({ message: "Дані успішно отримано та збережено!" });
    });
  });
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});