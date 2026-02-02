import { Module } from '@nestjs/common';
import { NotesService } from './notes.service';
import { NotesController } from './notes.controller';
import { DatabaseModule } from 'src/database/database.module';
@Module({
  imports: [DatabaseModule],
  providers: [NotesService],
  controllers: [NotesController],
  exports: [NotesService]
})
export class NotesModule {}
