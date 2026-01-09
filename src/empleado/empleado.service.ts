import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Empleado } from './entities/empleado.entity';
import { CreateEmpleadoDto } from './dto/create-empleado.dto';
import { UpdateEmpleadoDto } from './dto/update-empleado.dto';
import { PersonaService } from '../persona/persona.service';

@Injectable()
export class EmpleadoService {
  constructor(
    @InjectRepository(Empleado)
    private repo: Repository<Empleado>,
    private personaService: PersonaService,
  ) {}

  async create(dto: CreateEmpleadoDto): Promise<Empleado> {
    const persona = await this.personaService.findOne(dto.personaId);
    const empleado = this.repo.create({ ...dto, persona });
    return this.repo.save(empleado);
  }

  async findAll(): Promise<Empleado[]> {
    return this.repo.find({ relations: ['persona'] });
  }

  async findOne(id: number): Promise<Empleado> {
    const empleado = await this.repo.findOne({ where: { id }, relations: ['persona'] });
    if (!empleado) throw new NotFoundException('Empleado no encontrado');
    return empleado;
  }

  async update(id: number, dto: UpdateEmpleadoDto): Promise<Empleado> {
    if (dto.personaId) {
      const persona = await this.personaService.findOne(dto.personaId);
      dto = { ...dto, persona } as any;
    }
    await this.repo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const empleado = await this.findOne(id);
    return this.repo.remove(empleado);
  }
}
