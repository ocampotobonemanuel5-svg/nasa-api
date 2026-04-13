const mysql = require("mysql2/promise");

function buildConnectionConfig() {
  const connectionUrl =
    process.env.DATABASE_URL ||
    process.env.MYSQL_URL ||
    process.env.MYSQL_PUBLIC_URL ||
    process.env.MYSQL_PRIVATE_URL;

  if (connectionUrl) {
    const parsedUrl = new URL(connectionUrl);
    const useSsl =
      process.env.DB_SSL === "true" ||
      process.env.MYSQL_SSL === "true" ||
      parsedUrl.searchParams.get("ssl") === "true";

    return {
      host: parsedUrl.hostname,
      port: Number(parsedUrl.port || 3306),
      user: decodeURIComponent(parsedUrl.username),
      password: decodeURIComponent(parsedUrl.password),
      database: parsedUrl.pathname.replace(/^\//, ""),
      ssl: useSsl ? { rejectUnauthorized: false } : undefined,
    };
  }

  const useSsl = process.env.DB_SSL === "true" || process.env.MYSQL_SSL === "true";

  return {
    host: process.env.DB_HOST || process.env.MYSQLHOST,
    port: Number(process.env.DB_PORT || process.env.MYSQLPORT || 3306),
    user: process.env.DB_USER || process.env.MYSQLUSER,
    password: process.env.DB_PASSWORD || process.env.MYSQLPASSWORD,
    database: process.env.DB_NAME || process.env.MYSQLDATABASE,
    ssl: useSsl ? { rejectUnauthorized: false } : undefined,
  };
}

const connectionConfig = buildConnectionConfig();

const pool = mysql.createPool({
  ...connectionConfig,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = pool;
