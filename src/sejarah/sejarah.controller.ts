import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SejarahService } from './sejarah.service';
import { CreateSejarahDto } from './dto/create-sejarah.dto';
import { UpdateSejarahDto } from './dto/update-sejarah.dto';
import { Request } from 'express';

@Controller('sejarah')
export class SejarahController {
  constructor(private readonly sejarahService: SejarahService) {}

  @Post()
  async create(@Body() createSejarahDto: CreateSejarahDto) {
    return await this.sejarahService.create(createSejarahDto);
  }

  @Get('/:lang')
  async findAll(@Param('lang') lang: string) {
    const data = await this.sejarahService.findAll(lang); 

    const translations = data.flatMap(sejarah =>
      sejarah.translations.map(t => ({
        sejarahId: sejarah.id,
        id: t.id,
        lang: t.lang,
        title: t.title,
        description: t.description,
      }))
    );

    return {
      data: translations
    };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sejarahService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSejarahDto: UpdateSejarahDto) {
    return this.sejarahService.update(+id, updateSejarahDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sejarahService.remove(+id);
  }
}
