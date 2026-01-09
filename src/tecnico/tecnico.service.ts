import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tecnico } from './entities/tecnico.entity';
import { CreateTecnicoDto } from './dto/create-tecnico.dto';
import { UpdateTecnicoDto } from './dto/update-tecnico.dto';
import { paginate, PaginationQuery } from '../shared/pagination.util';

@Injectable()
export class TecnicoService {
  constructor(
    @InjectRepository(Tecnico)
    private repo: Repository<Tecnico>,
  ) {}

  async create(dto: CreateTecnicoDto): Promise<Tecnico> {
    const tecnico = this.repo.create(dto);
    return this.repo.save(tecnico);
  }

  async findAll(query: PaginationQuery) {
    const where = query.search
      ? { nombres: `%${query.search}%` } // Simple búsqueda por nombre
      : {};
    return paginate(this.repo, query, where);
  }

  async findOne(id: number): Promise<Tecnico> {
    const tecnico = await this.repo.findOne({ where: { id } });
    if (!tecnico) throw new NotFoundException('Técnico no encontrado');
    return tecnico;
  }

  async update(id: number, dto: UpdateTecnicoDto): Promise<Tecnico> {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<Tecnico> {
    const tecnico = await this.findOne(id);
    return this.repo.remove(tecnico);
  }
}
