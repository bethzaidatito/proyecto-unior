import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConsumoMaquinaria } from './entities/consumo-maquinaria.entity';
import { EquiposPesados } from '../equipos/entities/equipo.entity';
import { CreateConsumoDto } from './dto/create-consumo.dto';
import { UpdateConsumoDto } from './dto/update-consumo.dto';

@Injectable()
export class ConsumoService {
  constructor(
    @InjectRepository(ConsumoMaquinaria)
    private repo: Repository<ConsumoMaquinaria>,
    @InjectRepository(EquiposPesados)
    private equipoRepo: Repository<EquiposPesados>,
  ) {}

  async create(dto: CreateConsumoDto): Promise<ConsumoMaquinaria> {
    const equipo = await this.equipoRepo.findOne({ where: { id: dto.equipoId } });
    if (!equipo) throw new NotFoundException('Equipo no encontrado');

    const consumo = this.repo.create({
      equipo,
      fecha_registro: dto.fecha_registro,
      horas_uso: dto.horas_uso,
      combustible_litros: dto.combustible_litros,
      kilometraje: dto.kilometraje,
      costo_combustible: dto.costo_combustible,
      observaciones: dto.observaciones,
    });

    return this.repo.save(consumo);
  }

  async findAll(): Promise<ConsumoMaquinaria[]> {
    return this.repo.find({ relations: ['equipo'] });
  }

  async findOne(id: number): Promise<ConsumoMaquinaria> {
    const consumo = await this.repo.findOne({ where: { id }, relations: ['equipo'] });
    if (!consumo) throw new NotFoundException('Registro de consumo no encontrado');
    return consumo;
  }

  async update(id: number, dto: UpdateConsumoDto): Promise<ConsumoMaquinaria> {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const consumo = await this.findOne(id);
    return this.repo.remove(consumo);
  }
}
