import Database from 'better-sqlite3';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

const dbPath = process.env.SQLITE_DB_PATH || path.resolve(__dirname, '../../data/jobs.db');
const dbDir = path.dirname(dbPath);

if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
}

console.log('SQLite Database Path:', dbPath);
const db: Database.Database = new Database(dbPath);
db.pragma('journal_mode = WAL');

export default db;
