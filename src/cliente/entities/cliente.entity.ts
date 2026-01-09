import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('cliente')
export class Cliente {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  razon_social: string;

  @Column({ length: 20, nullable: true, unique: true })
  dip?: string;

  @Column({ length: 20, nullable: true })
  tipo_documento?: 'CI' | 'NIT' | 'PASAPORTE';

  @Column({ length: 150, nullable: true })
  representante?: string;

  @Column({ length: 20, nullable: true })
  telefono?: string;

  @Column({ length: 100, nullable: true })
  email?: string;

  @Column({ type: 'text', nullable: true })
  direccion?: string;

  @Column({ length: 50, nullable: true })
  ciudad?: string;

  @Column({ length: 50, nullable: true })
  pais?: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  saldo_actual: number;

  @Column({ default: true })
  estado: boolean;

  @Column({ type: 'text', nullable: true })
  observaciones?: string;
}
