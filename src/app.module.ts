import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NotesModule } from './notes/notes.module';
import { DatabaseModule } from './database/database.module';
import { SyncService } from './sync/sync.service';
import { SyncController } from './sync/sync.controller';

@Module({
  imports: [DatabaseModule, NotesModule],
  controllers: [AppController, SyncController],
  providers: [AppService, SyncService],
})
export class AppModule {}
