import { Sequelize } from "sequelize";
import * as dotenv from "dotenv";

dotenv.config();

// Проверяем настройки
console.log("🔧 Настройки БД:");
console.log("   DB_NAME:", process.env.DB_NAME);
console.log("   DB_USER:", process.env.DB_USER);
console.log("   DB_PASSWORD:", process.env.DB_PASSWORD ? "***" : "(пустой)");
console.log("   DB_HOST:", process.env.DB_HOST);
console.log("   DB_PORT:", process.env.DB_PORT);

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,  // будет пустая строка
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "postgres",
    logging: false
  }
);

export default sequelize;
