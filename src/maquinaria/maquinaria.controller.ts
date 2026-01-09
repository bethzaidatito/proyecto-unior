import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { MaquinariaService } from './maquinaria.service';
import { CreateMaquinariaDto } from './dto/create-maquinaria.dto';
import { UpdateMaquinariaDto } from './dto/update-maquinaria.dto';

@Controller('maquinarias')
export class MaquinariaController {
  constructor(private readonly service: MaquinariaService) {}

  @Post()
  create(@Body() dto: CreateMaquinariaDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateMaquinariaDto) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.service.remove(+id);
  }
}
