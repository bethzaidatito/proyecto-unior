import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { PagoAlquilerService } from './pago-alquiler.service';
import { PagoAlquiler } from './entities/pago-alquiler.enity';

@Controller('pagos')
export class PagoAlquilerController {
  constructor(private readonly service: PagoAlquilerService) {}

  @Post(':contratoId')
  create(@Param('contratoId') contratoId: number, @Body() data: Partial<PagoAlquiler>) {
    return this.service.create(+contratoId, data);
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
  update(@Param('id') id: number, @Body() data: Partial<PagoAlquiler>) {
    return this.service.update(+id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.service.remove(+id);
  }
}
