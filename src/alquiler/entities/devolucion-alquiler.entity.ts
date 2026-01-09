import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { DetalleAlquiler } from './detalle-alquiler.entity';

@Entity('devolucion_alquiler')
export class DevolucionAlquiler {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => DetalleAlquiler, { eager: true })
  @JoinColumn({ name: 'detalle_id' })
  detalle: DetalleAlquiler;

  @Column({ type: 'date' })
  fecha_devolucion: Date;

  @Column({ length: 50, nullable: true })
  estado_maquinaria?: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  multa?: number;

  @Column({ type: 'text', nullable: true })
  observaciones?: string;
}
