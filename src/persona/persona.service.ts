import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Persona } from './entities/persona.entity';
import { CreatePersonaDto } from './dto/create-persona.dto';
import { UpdatePersonaDto } from './dto/update-persona.dto';

@Injectable()
export class PersonaService {
  constructor(
    @InjectRepository(Persona)
    private repo: Repository<Persona>,
  ) {}

  async create(dto: CreatePersonaDto): Promise<Persona> {
    const persona = this.repo.create(dto);
    return this.repo.save(persona);
  }

  async findAll(): Promise<Persona[]> {
    return this.repo.find();
  }

  async findOne(id: number): Promise<Persona> {
    const persona = await this.repo.findOne({ where: { id } });
    if (!persona) throw new NotFoundException('Persona no encontrada');
    return persona;
  }

  async update(id: number, dto: UpdatePersonaDto): Promise<Persona> {
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const persona = await this.findOne(id);
    await this.repo.remove(persona);
  }
}
