import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { DevolucionAlquilerService } from './devolucion-alquiler.service';
import { DevolucionAlquiler } from './entities/devolucion-alquiler.entity';

@Controller('devoluciones')
export class DevolucionAlquilerController {
  constructor(private readonly service: DevolucionAlquilerService) {}

  @Post(':detalleId')
  create(@Param('detalleId') detalleId: number, @Body() data: Partial<DevolucionAlquiler>) {
    return this.service.create(+detalleId, data);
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
  update(@Param('id') id: number, @Body() data: Partial<DevolucionAlquiler>) {
    return this.service.update(+id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.service.remove(+id);
  }
}
