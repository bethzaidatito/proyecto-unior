import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MovimientoEquipo } from './entities/movimientos-equipo.entity';
import { EquiposPesados } from '../equipos/entities/equipo.entity';
import { CreateMovimientoEquipoDto } from './dto/create-movimientos-equipo.dto';
import { UpdateMovimientoEquipoDto } from './dto/update-movimientos-equipo.dto';

@Injectable()
export class MovimientoEquipoService {
  constructor(
    @InjectRepository(MovimientoEquipo)
    private repo: Repository<MovimientoEquipo>,
    @InjectRepository(EquiposPesados)
    private equipoRepo: Repository<EquiposPesados>,
  ) {}

  async create(dto: CreateMovimientoEquipoDto): Promise<MovimientoEquipo> {
    const equipo = await this.equipoRepo.findOne({ where: { id: dto.equipoId } });
    if (!equipo) throw new NotFoundException('Equipo no encontrado');

    const movimiento = this.repo.create({
      equipo,
      tipo_movimiento: dto.tipo_movimiento,
      fecha: dto.fecha,
      cantidad: dto.cantidad || 1,
      costo_unitario: dto.costo_unitario,
      descripcion: dto.descripcion,
    });

    return this.repo.save(movimiento);
  }

  async findAll(): Promise<MovimientoEquipo[]> {
    return this.repo.find({ relations: ['equipo'] });
  }

  async findOne(id: number): Promise<MovimientoEquipo> {
    const movimiento = await this.repo.findOne({ where: { id }, relations: ['equipo'] });
    if (!movimiento) throw new NotFoundException('Movimiento no encontrado');
    return movimiento;
  }

  async update(id: number, dto: UpdateMovimientoEquipoDto): Promise<MovimientoEquipo> {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const movimiento = await this.findOne(id);
    return this.repo.remove(movimiento);
  }
}
