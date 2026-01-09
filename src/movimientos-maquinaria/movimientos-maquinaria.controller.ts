import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { MovimientoMaquinariaService } from './movimientos-maquinaria.service';
import { CreateMovimientoMaquinariaDto } from './dto/create-movimientos-maquinaria.dto';
import { UpdateMovimientoMaquinariaDto } from './dto/update-movimientos-maquinaria.dto';

@Controller('movimientos-maquinaria')
export class MovimientoMaquinariaController {
  constructor(private readonly service: MovimientoMaquinariaService) {}

  @Post()
  create(@Body() dto: CreateMovimientoMaquinariaDto) {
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
  update(@Param('id') id: number, @Body() dto: UpdateMovimientoMaquinariaDto) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.service.remove(+id);
  }
}
