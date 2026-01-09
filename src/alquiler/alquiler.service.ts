import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContratoAlquiler } from './entities/contrato-alquiler.entity';
import { DetalleAlquiler } from './entities/detalle-alquiler.entity';
import { CreateContratoAlquilerDto } from './dto/create-contrato-alquiler.dto';
import { UpdateContratoAlquilerDto } from './dto/update-contrato-alquiler.dto';
import { ClienteService } from '../cliente/cliente.service';
import { Maquinaria } from '../maquinaria/entities/maquinaria.entity';
import { EquiposPesados } from '../equipos/entities/equipo.entity';

@Injectable()
export class AlquilerService {
  constructor(
    @InjectRepository(ContratoAlquiler)
    private repo: Repository<ContratoAlquiler>,

    @InjectRepository(DetalleAlquiler)
    private detalleRepo: Repository<DetalleAlquiler>,

    private clienteService: ClienteService,
  ) {}

  // Crear contrato de alquiler con detalles
  async create(dto: CreateContratoAlquilerDto): Promise<ContratoAlquiler> {
    const cliente = await this.clienteService.findOne(dto.clienteId);
    if (!cliente) throw new NotFoundException('Cliente no encontrado');

    const contrato = this.repo.create({
      cliente,
      fecha_inicio: dto.fecha_inicio,
      fecha_fin: dto.fecha_fin,
    });

    const savedContrato = await this.repo.save(contrato);

    if (dto.detalles && dto.detalles.length > 0) {
      const detalles: Partial<DetalleAlquiler>[] = dto.detalles.map((d) => ({
        contrato: savedContrato, // ⚡ corregido para TypeORM
        maquinaria: d.maquinariaId ? { id: d.maquinariaId } as Maquinaria : undefined,
        equipo: d.equipoId ? { id: d.equipoId } as EquiposPesados : undefined,
        costo_diario: d.costo_diario,
        dias: d.dias,
        subtotal: d.subtotal ?? d.costo_diario * d.dias,
      }));

      await this.detalleRepo.save(detalles);
    }

    return this.findOne(savedContrato.id);
  }

  // Obtener todos los contratos
  async findAll(): Promise<ContratoAlquiler[]> {
    return this.repo.find({
      relations: ['cliente', 'detalles', 'detalles.maquinaria', 'detalles.equipo'],
    });
  }

  // Obtener un contrato por ID
  async findOne(id: number): Promise<ContratoAlquiler> {
    const contrato = await this.repo.findOne({
      where: { id },
      relations: ['cliente', 'detalles', 'detalles.maquinaria', 'detalles.equipo'],
    });
    if (!contrato) throw new NotFoundException('Contrato no encontrado');
    return contrato;
  }

  // Actualizar contrato
  async update(id: number, dto: UpdateContratoAlquilerDto): Promise<ContratoAlquiler> {
    if (dto.clienteId) {
      const cliente = await this.clienteService.findOne(dto.clienteId);
      if (!cliente) throw new NotFoundException('Cliente no encontrado');
      dto = { ...dto, cliente } as any;
    }

    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  // Eliminar contrato
  async remove(id: number) {
    const contrato = await this.findOne(id);
    return this.repo.remove(contrato);
  }
}
