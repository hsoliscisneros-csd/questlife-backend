import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import 'dotenv/config'
import pool from '../src/config/database.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

async function seed() {
  const client = await pool.connect()
  try {
    const seedsDir = path.join(__dirname, 'seeds')
    const files = fs.readdirSync(seedsDir).filter((f) => f.endsWith('.sql')).sort()

    for (const file of files) {
      const sql = fs.readFileSync(path.join(seedsDir, file), 'utf8')
      await client.query(sql)
      console.log(`Seeded: ${file}`)
    }
  } finally {
    client.release()
    await pool.end()
  }
}

seed().catch((err) => {
  console.error('Seed failed:', err.message)
  process.exit(1)
})
