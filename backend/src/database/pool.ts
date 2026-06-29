import mysql from 'mysql2/promise'

import { env } from '../config/env'

export const pool = mysql.createPool({
  host: env.dbHost,
  port: env.dbPort,
  database: env.dbName,
  user: env.dbUser,
  password: env.dbPassword,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: 'Z',
})

export async function testConnection() {
  const connection = await pool.getConnection()
  await connection.ping()
  connection.release()
}

export async function waitForDatabase(maxAttempts = 20, delayMs = 3000) {
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      await testConnection()
      return
    } catch (error) {
      if (attempt === maxAttempts) {
        throw error
      }

      console.warn(`Database not ready yet (attempt ${attempt}/${maxAttempts}); retrying in ${delayMs}ms`)
      await new Promise((resolve) => setTimeout(resolve, delayMs))
    }
  }
}

export async function closePool() {
  await pool.end()
}
