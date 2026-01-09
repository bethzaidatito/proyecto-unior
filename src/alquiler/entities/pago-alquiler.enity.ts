import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ContratoAlquiler } from './contrato-alquiler.entity';

@Entity('pago_alquiler')
export class PagoAlquiler {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => ContratoAlquiler, { eager: true })
  @JoinColumn({ name: 'contrato_id' })
  contrato: ContratoAlquiler;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  fecha_pago: Date;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  monto: number;

  @Column({ length: 50, nullable: true })
  metodo_pago?: string;

  @Column({ type: 'text', nullable: true })
  observaciones?: string;
}
