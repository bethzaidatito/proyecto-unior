import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Maquinaria } from './entities/maquinaria.entity';
import { CreateMaquinariaDto } from './dto/create-maquinaria.dto';
import { UpdateMaquinariaDto } from './dto/update-maquinaria.dto';

@Injectable()
export class MaquinariaService {
  constructor(
    @InjectRepository(Maquinaria)
    private repo: Repository<Maquinaria>,
  ) {}

  async create(dto: CreateMaquinariaDto): Promise<Maquinaria> {
    const maquinaria = this.repo.create(dto);
    return this.repo.save(maquinaria);
  }

  async findAll(): Promise<Maquinaria[]> {
    return this.repo.find({ relations: ['movimientos'] });
  }

  async findOne(id: number): Promise<Maquinaria> {
    const maquinaria = await this.repo.findOne({ where: { id }, relations: ['movimientos'] });
    if (!maquinaria) throw new NotFoundException('Maquinaria no encontrada');
    return maquinaria;
  }

  async update(id: number, dto: UpdateMaquinariaDto): Promise<Maquinaria> {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const maquinaria = await this.findOne(id);
    return this.repo.remove(maquinaria);
  }
}
