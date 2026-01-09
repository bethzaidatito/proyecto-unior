import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PagoAlquiler } from './entities/pago-alquiler.enity';
import { ContratoAlquiler } from './entities/contrato-alquiler.entity';

@Injectable()
export class PagoAlquilerService {
  constructor(
    @InjectRepository(PagoAlquiler)
    private repo: Repository<PagoAlquiler>,
    @InjectRepository(ContratoAlquiler)
    private contratoRepo: Repository<ContratoAlquiler>,
  ) {}

  async create(contratoId: number, data: Partial<PagoAlquiler>): Promise<PagoAlquiler> {
    const contrato = await this.contratoRepo.findOne({ where: { id: contratoId } });
    if (!contrato) throw new NotFoundException('Contrato no encontrado');

    const pago = this.repo.create({ ...data, contrato });
    return this.repo.save(pago);
  }

  async findAll(): Promise<PagoAlquiler[]> {
    return this.repo.find({ relations: ['contrato'] });
  }

  async findOne(id: number): Promise<PagoAlquiler> {
    const pago = await this.repo.findOne({ where: { id }, relations: ['contrato'] });
    if (!pago) throw new NotFoundException('Pago no encontrado');
    return pago;
  }

  async update(id: number, data: Partial<PagoAlquiler>): Promise<PagoAlquiler> {
    await this.repo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    const pago = await this.findOne(id);
    return this.repo.remove(pago);
  }
}
