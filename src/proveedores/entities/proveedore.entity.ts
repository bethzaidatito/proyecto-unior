import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('proveedor')
export class Proveedor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  nombre: string;

  @Column({ length: 100, nullable: true })
  contacto?: string;

  @Column({ length: 20, nullable: true })
  telefono?: string;

  @Column({ length: 100, nullable: true })
  email?: string;

  @Column({ type: 'text', nullable: true })
  direccion?: string;

  @Column({ type: 'boolean', default: true })
  estado?: boolean;

  @Column({ type: 'text', nullable: true })
  observaciones?: string;
}
