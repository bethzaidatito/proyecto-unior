import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Asignacion } from './entities/asignacion.entity';
import { CreateAsignacionDto } from './dto/create-asignacion.dto';
import { UpdateAsignacionDto } from './dto/update-asignacion.dto';
import { Empleado } from '../empleado/entities/empleado.entity';
import { Maquinaria } from '../maquinaria/entities/maquinaria.entity';
import { EquiposPesados } from '../equipos/entities/equipo.entity';

@Injectable()
export class AsignacionService {
  constructor(
    @InjectRepository(Asignacion)
    private readonly repo: Repository<Asignacion>,

    @InjectRepository(Empleado)
    private readonly empleadoRepo: Repository<Empleado>,

    @InjectRepository(Maquinaria)
    private readonly maquinariaRepo: Repository<Maquinaria>,

    @InjectRepository(EquiposPesados)
    private readonly equipoRepo: Repository<EquiposPesados>,
  ) {}

  async create(dto: CreateAsignacionDto): Promise<Asignacion> {
    // Regla: no se puede asignar ambos a la vez
    if (dto.maquinariaId && dto.equipoId) {
      throw new BadRequestException(
        'Debe seleccionar solo Maquinaria o Equipo, no ambos.',
      );
    }

    const empleado = await this.empleadoRepo.findOne({
      where: { id: dto.empleadoId },
    });

    if (!empleado) {
      throw new NotFoundException('Empleado no encontrado');
    }

    const asignacion = this.repo.create({
      empleado: { id: dto.empleadoId } as Empleado,
      maquinaria: dto.maquinariaId
        ? ({ id: dto.maquinariaId } as Maquinaria)
        : undefined,
      equipo: dto.equipoId
        ? ({ id: dto.equipoId } as EquiposPesados)
        : undefined,
      fecha_asignacion: dto.fecha_asignacion as any,
      fecha_devolucion: dto.fecha_devolucion as any,
      estado: dto.estado || 'Activa',
      observaciones: dto.observaciones,
    });

    return this.repo.save(asignacion);
  }

  async findAll(): Promise<Asignacion[]> {
    return this.repo.find({
      relations: ['empleado', 'maquinaria', 'equipo'],
    });
  }

  async findOne(id: number): Promise<Asignacion> {
    const asignacion = await this.repo.findOne({
      where: { id },
      relations: ['empleado', 'maquinaria', 'equipo'],
    });

    if (!asignacion) {
      throw new NotFoundException('Asignación no encontrada');
    }

    return asignacion;
  }

  async update(id: number, dto: UpdateAsignacionDto): Promise<Asignacion> {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const asignacion = await this.findOne(id);
    return this.repo.remove(asignacion);
  }
}
