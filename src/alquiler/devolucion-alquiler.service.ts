import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DevolucionAlquiler } from './entities/devolucion-alquiler.entity';
import { DetalleAlquiler } from './entities/detalle-alquiler.entity';

@Injectable()
export class DevolucionAlquilerService {
  constructor(
    @InjectRepository(DevolucionAlquiler)
    private repo: Repository<DevolucionAlquiler>,
    @InjectRepository(DetalleAlquiler)
    private detalleRepo: Repository<DetalleAlquiler>,
  ) {}

  async create(detalleId: number, data: Partial<DevolucionAlquiler>): Promise<DevolucionAlquiler> {
    const detalle = await this.detalleRepo.findOne({ where: { id: detalleId } });
    if (!detalle) throw new NotFoundException('Detalle de alquiler no encontrado');

    const devolucion = this.repo.create({ ...data, detalle });
    return this.repo.save(devolucion);
  }

  async findAll(): Promise<DevolucionAlquiler[]> {
    return this.repo.find({ relations: ['detalle', 'detalle.maquinaria', 'detalle.equipo'] });
  }

  async findOne(id: number): Promise<DevolucionAlquiler> {
    const devolucion = await this.repo.findOne({
      where: { id },
      relations: ['detalle', 'detalle.maquinaria', 'detalle.equipo'],
    });
    if (!devolucion) throw new NotFoundException('Devolución no encontrada');
    return devolucion;
  }

  async update(id: number, data: Partial<DevolucionAlquiler>): Promise<DevolucionAlquiler> {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    const devolucion = await this.findOne(id);
    return this.repo.remove(devolucion);
  }
}
