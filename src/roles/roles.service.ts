import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './entities/role.entity';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private roleRepo: Repository<Role>,
  ) {}

  async create(nombre: string): Promise<Role> {
    const role = this.roleRepo.create({ nombre });
    return this.roleRepo.save(role);
  }

  async findAll(): Promise<Role[]> {
    return this.roleRepo.find();
  }

  async findOne(id: number): Promise<Role> {
    const role = await this.roleRepo.findOne({ where: { id } });
    if (!role) throw new NotFoundException('Rol no encontrado');
    return role;
  }

  async findByName(nombre: string): Promise<Role> {
    const role = await this.roleRepo.findOne({ where: { nombre } });
    if (!role) throw new NotFoundException('Rol no encontrado');
    return role;
  }

  async update(id: number, nombre: string): Promise<Role> {
    const role = await this.findOne(id); // asegura que exista
    role.nombre = nombre;
    return this.roleRepo.save(role);
  }

  async remove(id: number): Promise<void> {
    const role = await this.findOne(id); // asegura que exista
    await this.roleRepo.remove(role);
  }
}
