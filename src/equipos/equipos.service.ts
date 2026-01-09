import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EquiposPesados } from './entities/equipo.entity';
import { CreateEquipoDto } from './dto/create-equipo.dto';
import { UpdateEquipoDto } from './dto/update-equipo.dto';

@Injectable()
export class EquiposService {
  constructor(
    @InjectRepository(EquiposPesados)
    private repo: Repository<EquiposPesados>,
  ) {}

  async create(dto: CreateEquipoDto): Promise<EquiposPesados> {
    const equipo = this.repo.create(dto);
    return this.repo.save(equipo);
  }

  async findAll(): Promise<EquiposPesados[]> {
    return this.repo.find({ relations: ['movimientos', 'asignaciones', 'detallesAlquiler', 'mantenimientos', 'consumos'] });
  }

  async findOne(id: number): Promise<EquiposPesados> {
    const equipo = await this.repo.findOne({ where: { id }, relations: ['movimientos', 'asignaciones', 'detallesAlquiler', 'mantenimientos', 'consumos'] });
    if (!equipo) throw new NotFoundException('Equipo no encontrado');
    return equipo;
  }

  async update(id: number, dto: UpdateEquipoDto): Promise<EquiposPesados> {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const equipo = await this.findOne(id);
    return this.repo.remove(equipo);
  }
}
