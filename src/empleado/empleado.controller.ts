import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { EmpleadoService } from './empleado.service';
import { CreateEmpleadoDto } from './dto/create-empleado.dto';
import { UpdateEmpleadoDto } from './dto/update-empleado.dto';

@Controller('empleados')
export class EmpleadoController {
  constructor(private readonly empleadoService: EmpleadoService) {}

  @Post()
  create(@Body() dto: CreateEmpleadoDto) {
    return this.empleadoService.create(dto);
  }

  @Get()
  findAll() {
    return this.empleadoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.empleadoService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateEmpleadoDto) {
    return this.empleadoService.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.empleadoService.remove(+id);
  }
}
