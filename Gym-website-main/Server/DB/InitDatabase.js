import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import fs from 'fs/promises'; 

dotenv.config();

async function initDatabase() {
  try {
    const con = await mysql.createConnection({
      host: process.env.HOST,
      user: process.env.USER,
      password: process.env.PASSWORD,
      multipleStatements: true, 
    });

    console.log("Connected!");

    const sql = await fs.readFile('./SQLFile.sql', 'utf8');

    await con.query(sql);

    console.log("Database initialized successfully.");

    await con.end();
  } catch (err) {
    console.error("Error:", err.message);
  }
}

initDatabase();