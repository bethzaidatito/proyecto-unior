import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Cliente } from '../../cliente/entities/cliente.entity';
import { DetalleAlquiler } from './detalle-alquiler.entity';

@Entity('contrato_alquiler')
export class ContratoAlquiler {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Cliente, { eager: true })
  @JoinColumn({ name: 'cliente_id' })
  cliente: Cliente;

  @Column({ type: 'date' })
  fecha_inicio: Date;

  @Column({ type: 'date' })
  fecha_fin: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  total?: number;

  @Column({ type: 'varchar', length: 20, default: 'Activo' })
  estado: 'Activo' | 'Cerrado';

  @OneToMany(() => DetalleAlquiler, detalle => detalle.contrato, { cascade: true })
  detalles: DetalleAlquiler[];
}
