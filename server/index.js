import express from "express";
import cors from "cors";
import sequelize from "./config/database.js";
import "./models/index.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Маршрут для проверки подключения к БД
app.get("/db-test", async (req, res) => {
  try {
    await sequelize.authenticate();
    const [result] = await sequelize.query("SELECT current_database(), current_user, version()");
    res.json({
      status: "connected",
      database: result[0].current_database,
      user: result[0].current_user,
      version: result[0].version.split(",")[0],
      message: "✅ PostgreSQL подключена успешно!"
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      error: error.message,
      details: error.original ? error.original.message : "No details",
      message: "❌ Ошибка подключения к PostgreSQL"
    });
  }
});

// Основные маршруты
app.get("/", (req, res) => {
  res.json({
    message: "Rental Service API с PostgreSQL",
    database: "PostgreSQL 17",
    endpoints: {
      database: "GET /db-test - проверка БД",
      offers: "GET /api/offers - предложения",
      users: "GET /api/users - пользователи"
    }
  });
});

// Пример данных
app.get("/api/offers", (req, res) => {
  res.json({
    message: "Предложения по аренде",
    data: [
      { id: 1, title: "Париж, квартира", city: "Paris", price: 15000, type: "apartment" },
      { id: 2, title: "Амстердам, дом", city: "Amsterdam", price: 25000, type: "house" }
    ]
  });
});

app.get("/api/users", (req, res) => {
  res.json({
    message: "Пользователи системы",
    data: [
      { id: 1, name: "Иван Иванов", email: "ivan@test.com", type: "pro" },
      { id: 2, name: "Мария Петрова", email: "maria@test.com", type: "normal" }
    ]
  });
});

// Запуск сервера
const startServer = async () => {
  console.log("🔄 Инициализация сервера...");
  
  try {
    console.log("1. Подключаемся к PostgreSQL...");
    await sequelize.authenticate();
    console.log("   ✅ Аутентификация успешна");
    
    console.log("2. Синхронизируем модели...");
    await sequelize.sync({ alter: true });
    console.log("   ✅ Таблицы созданы/обновлены");
    
    console.log("3. Проверяем таблицы...");
    const [tables] = await sequelize.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `);
    console.log(`   📊 Найдено таблиц: ${tables.length}`);
    tables.forEach(t => console.log(`      - ${t.table_name}`));
    
    app.listen(PORT, () => {
      console.log("\n" + "=".repeat(50));
      console.log("🚀 СЕРВЕР ЗАПУЩЕН УСПЕШНО!");
      console.log("=".repeat(50));
      console.log(`📡 Порт: ${PORT}`);
      console.log(`🌐 URL: http://localhost:${PORT}`);
      console.log(`📊 База: ${process.env.DB_NAME} (PostgreSQL)`);
      console.log(`👤 Пользователь: ${process.env.DB_USER}`);
      console.log(`🔗 Тест БД: http://localhost:${PORT}/db-test`);
      console.log("=".repeat(50));
    });
    
  } catch (error) {
    console.error("\n❌ КРИТИЧЕСКАЯ ОШИБКА:");
    console.error("   Сообщение:", error.message);
    if (error.original) {
      console.error("   PostgreSQL:", error.original.message);
    }
    console.error("\n🔧 Проверьте:");
    console.error("   1. База 'rental_service' создана?");
    console.error("   2. Пароль в .env правильный? (пустой)");
    console.error("   3. PostgreSQL служба запущена?");
    
    // Запускаем без БД для демонстрации
    app.listen(PORT, () => {
      console.log(`\n⚠️  Сервер запущен БЕЗ БД: http://localhost:${PORT}`);
    });
  }
};

startServer();