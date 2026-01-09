import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards, ParseIntPipe } from '@nestjs/common';
import type { CreateTecnicoDto } from './dto/create-tecnico.dto';
import type { UpdateTecnicoDto } from './dto/update-tecnico.dto';
import type { PaginationQuery } from '../shared/pagination.util';
import { TecnicoService } from './tecnico.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard) // Protege todas las rutas
@Controller('tecnicos')
export class TecnicoController {
  constructor(private readonly service: TecnicoService) {}

  @Post()
  create(@Body() dto: CreateTecnicoDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll(@Query() query: PaginationQuery) {
    return this.service.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTecnicoDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
