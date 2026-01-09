import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';

@Entity('persona')
export class Persona {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  nombres: string;

  @Column({ length: 90 })
  apellido_paterno: string;

  @Column({ length: 90, nullable: true })
  apellido_materno?: string;

  @Column({ length: 20, unique: true })
  ci: string;

  @Column({ length: 20, nullable: true })
  telefono?: string;

  @Column({ length: 100, nullable: true })
  direccion?: string;

  @Column({ type: 'date', nullable: true })
  fecha_nacimiento?: Date;

  @Column({ type: 'char', length: 1, nullable: true })
  genero?: 'M' | 'F';
}
