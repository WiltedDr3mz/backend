const mysql = require("mysql2/promise");
const dotenv = require("dotenv");
dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "futbol_equipos",
  waitforconnections: true,
  connectionlimit: 10,
  queuelimit: 0,
});
module.exports = pool;
