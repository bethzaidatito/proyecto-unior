import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { AlquilerService } from './alquiler.service';
import { CreateContratoAlquilerDto } from './dto/create-contrato-alquiler.dto';
import { UpdateContratoAlquilerDto } from './dto/update-contrato-alquiler.dto';

@Controller('alquileres')
export class AlquilerController {
  constructor(private readonly alquilerService: AlquilerService) {}

  @Post()
  create(@Body() dto: CreateContratoAlquilerDto) {
    return this.alquilerService.create(dto);
  }

  @Get()
  findAll() {
    return this.alquilerService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.alquilerService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateContratoAlquilerDto) {
    return this.alquilerService.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.alquilerService.remove(+id);
  }
}
