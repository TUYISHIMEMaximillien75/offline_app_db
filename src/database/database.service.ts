import { Injectable, OnModuleInit } from '@nestjs/common'
import Database from 'better-sqlite3'

@Injectable()
export class DatabaseService implements OnModuleInit {
  db: Database.Database

  onModuleInit() {
    this.db = new Database('offline.db')

    this.db.prepare(`
      CREATE TABLE IF NOT EXISTS notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        content TEXT,
        synced INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `).run()
  }
}
