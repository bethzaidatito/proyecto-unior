import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MantenimientoEquipos } from './entities/mantenimiento.entity';
import { CreateMantenimientoDto } from './dto/create-mantenimiento.dto';
import { UpdateMantenimientoDto } from './dto/update-mantenimiento.dto';
import { Maquinaria } from '../maquinaria/entities/maquinaria.entity';
import { EquiposPesados } from '../equipos/entities/equipo.entity';
import { Tecnico } from '../tecnico/entities/tecnico.entity';

@Injectable()
export class MantenimientoService {
  constructor(
    @InjectRepository(MantenimientoEquipos)
    private repo: Repository<MantenimientoEquipos>,
    @InjectRepository(Maquinaria)
    private maquinariaRepo: Repository<Maquinaria>,
    @InjectRepository(EquiposPesados)
    private equiposRepo: Repository<EquiposPesados>,
    @InjectRepository(Tecnico)
    private tecnicoRepo: Repository<Tecnico>,
  ) {}

  async create(dto: CreateMantenimientoDto): Promise<MantenimientoEquipos> {
    const mantenimiento = this.repo.create();

    if (dto.maquinariaId) {
      const maquinaria = await this.maquinariaRepo.findOne({ where: { id: dto.maquinariaId } });
      if (!maquinaria) throw new NotFoundException('Maquinaria no encontrada');
      mantenimiento.maquinaria = maquinaria;
    }

    if (dto.equipoId) {
      const equipo = await this.equiposRepo.findOne({ where: { id: dto.equipoId } });
      if (!equipo) throw new NotFoundException('Equipo no encontrado');
      mantenimiento.equipo = equipo;
    }

    if (dto.tecnicoId) {
      const tecnico = await this.tecnicoRepo.findOne({ where: { id: dto.tecnicoId } });
      if (!tecnico) throw new NotFoundException('Técnico no encontrado');
      mantenimiento.tecnico = tecnico;
    }

    Object.assign(mantenimiento, dto);
    return this.repo.save(mantenimiento);
  }

  async findAll(): Promise<MantenimientoEquipos[]> {
    return this.repo.find({ relations: ['maquinaria','equipo','tecnico'] });
  }

  async findOne(id: number): Promise<MantenimientoEquipos> {
    const mantenimiento = await this.repo.findOne({ where: { id }, relations: ['maquinaria','equipo','tecnico'] });
    if (!mantenimiento) throw new NotFoundException('Mantenimiento no encontrado');
    return mantenimiento;
  }

  async update(id: number, dto: UpdateMantenimientoDto): Promise<MantenimientoEquipos> {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const mantenimiento = await this.findOne(id);
    return this.repo.remove(mantenimiento);
  }
}
