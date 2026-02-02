import { Injectable } from '@nestjs/common'
import { DatabaseService } from '../database/database.service'

@Injectable()
export class NotesService {
  constructor(private dbService: DatabaseService) {}

  create(content: string) {
    return this.dbService.db
      .prepare('INSERT INTO notes (content, synced) VALUES (?, 0)')
      .run(content)
  }

  findAll() {
    return this.dbService.db
      .prepare('SELECT * FROM notes ORDER BY id DESC')
      .all()
  }

  unsynced() {
    return this.dbService.db
      .prepare('SELECT * FROM notes WHERE synced = 0')
      .all()
  }

  markSynced(id: number) {
    return this.dbService.db
      .prepare('UPDATE notes SET synced = 1 WHERE id = ?')
      .run(id)
  }
}
