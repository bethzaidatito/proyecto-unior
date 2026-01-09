import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Compra } from './entities/compra.entity';
import { DetalleCompra } from './entities/detalle-compra.entity';
import { CreateCompraDto } from './dto/create-compra.dto';
import { UpdateCompraDto } from './dto/update-compra.dto';
import { Maquinaria } from '../maquinaria/entities/maquinaria.entity';
import { EquiposPesados } from '../equipos/entities/equipo.entity';
import { ProveedoresService } from '../proveedores/proveedores.service';

@Injectable()
export class CompraService {
  constructor(
    @InjectRepository(Compra)
    private repo: Repository<Compra>,

    @InjectRepository(DetalleCompra)
    private detalleRepo: Repository<DetalleCompra>,

    private proveedoresService: ProveedoresService,
  ) {}

  // Crear compra con detalles
  async create(dto: CreateCompraDto): Promise<Compra> {
    const proveedor = await this.proveedoresService.findOne(dto.proveedorId);
    if (!proveedor) throw new NotFoundException('Proveedor no encontrado');

    const compra = this.repo.create({
      proveedor,
      estado: dto.estado || 'Registrada',
      fecha: dto.fecha ? new Date(dto.fecha) : undefined,
    });

    const savedCompra = await this.repo.save(compra);

    if (dto.detalles && dto.detalles.length > 0) {
      const detalles: Partial<DetalleCompra>[] = dto.detalles.map((d) => ({
        compra: savedCompra,
        maquinaria: d.maquinariaId ? { id: d.maquinariaId } as Maquinaria : undefined,
        equipo: d.equipoId ? { id: d.equipoId } as EquiposPesados : undefined,
        cantidad: d.cantidad,
        costo_unitario: d.costo_unitario,
        subtotal: d.subtotal ?? d.cantidad * d.costo_unitario,
      }));

      await this.detalleRepo.save(detalles);
    }

    return this.findOne(savedCompra.id);
  }

  // Obtener todas las compras
  async findAll(): Promise<Compra[]> {
    return this.repo.find({
      relations: ['proveedor', 'detalles', 'detalles.maquinaria', 'detalles.equipo'],
    });
  }

  // Obtener una compra por ID
  async findOne(id: number): Promise<Compra> {
    const compra = await this.repo.findOne({
      where: { id },
      relations: ['proveedor', 'detalles', 'detalles.maquinaria', 'detalles.equipo'],
    });
    if (!compra) throw new NotFoundException('Compra no encontrada');
    return compra;
  }

  // Actualizar compra
  async update(id: number, dto: UpdateCompraDto): Promise<Compra> {
    if (dto.proveedorId) {
      const proveedor = await this.proveedoresService.findOne(dto.proveedorId);
      if (!proveedor) throw new NotFoundException('Proveedor no encontrado');
      dto = { ...dto, proveedor } as any;
    }

    if (dto.fecha) {
      dto = { ...dto, fecha: new Date(dto.fecha) } as any;
    }

    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  // Eliminar compra
  async remove(id: number) {
    const compra = await this.findOne(id);
    return this.repo.remove(compra);
  }
}
