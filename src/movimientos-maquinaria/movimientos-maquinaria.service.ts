import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MovimientoMaquinaria } from './entities/movimientos-maquinaria.entity';
import { Maquinaria } from '../maquinaria/entities/maquinaria.entity';
import { CreateMovimientoMaquinariaDto } from './dto/create-movimientos-maquinaria.dto';
import { UpdateMovimientoMaquinariaDto } from './dto/update-movimientos-maquinaria.dto';

@Injectable()
export class MovimientoMaquinariaService {
  constructor(
    @InjectRepository(MovimientoMaquinaria)
    private repo: Repository<MovimientoMaquinaria>,
    @InjectRepository(Maquinaria)
    private maquinariaRepo: Repository<Maquinaria>,
  ) {}

  async create(dto: CreateMovimientoMaquinariaDto): Promise<MovimientoMaquinaria> {
    const maquinaria = await this.maquinariaRepo.findOne({ where: { id: dto.maquinariaId } });
    if (!maquinaria) throw new NotFoundException('Maquinaria no encontrada');

    const movimiento = this.repo.create({
      maquinaria,
      fecha_registro: dto.fecha_registro,
      tipo_movimiento: dto.tipo_movimiento,
      cantidad: dto.cantidad || 1,
      costo_unitario: dto.costo_unitario,
      observacion: dto.observacion,
    });

    return this.repo.save(movimiento);
  }

  async findAll(): Promise<MovimientoMaquinaria[]> {
    return this.repo.find({ relations: ['maquinaria'] });
  }

  async findOne(id: number): Promise<MovimientoMaquinaria> {
    const movimiento = await this.repo.findOne({ where: { id }, relations: ['maquinaria'] });
    if (!movimiento) throw new NotFoundException('Movimiento no encontrado');
    return movimiento;
  }

  async update(id: number, dto: UpdateMovimientoMaquinariaDto): Promise<MovimientoMaquinaria> {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const movimiento = await this.findOne(id);
    return this.repo.remove(movimiento);
  }
}
