import { Controller, Get, Post, Body, Param } from '@nestjs/common'
import { NotesService } from './notes.service'

@Controller('notes')
export class NotesController {
  constructor(private service: NotesService) {}

  @Post()
  create(@Body('content') content: string) {
    return this.service.create(content)
  }

  @Get()
  findAll() {
    return this.service.findAll()
  }

  @Get('unsynced')
  unsynced() {
    return this.service.unsynced()
  }

  @Post('mark-synced/:id')
  mark(@Param('id') id: number) {
    return this.service.markSynced(+id)
  }
}
