import { Injectable, Logger } from '@nestjs/common'
import axios from 'axios'
import { NotesService } from '../notes/notes.service'

@Injectable()
export class SyncService {
  private readonly logger = new Logger(SyncService.name)

  constructor(private notesService: NotesService) {}

  async hasInternet(): Promise<boolean> {
    try {
      await axios.get('https://www.google.com', { timeout: 3000 })
      return true
    } catch {
      return false
    }
  }

  async syncNotes() {
    const online = await this.hasInternet()
    if (!online) {
      this.logger.log('No internet. Sync skipped.')
      return
    }else if(online){
        console.log("You are online I can se it")
    }


    const unsynced = this.notesService.unsynced()

    if (unsynced.length === 0) {
        console.log("33")

      this.logger.log('Nothing to sync.')
      return
    }

    // simulate online upload
    await axios.post(
      'http://localhost:5900/online_server',
      unsynced,
    )

    // mark as synced
    unsynced.forEach(note => {
      this.notesService.markSynced(note.id)
    })

    this.logger.log(`Synced ${unsynced.length} notes`)
  }
}
