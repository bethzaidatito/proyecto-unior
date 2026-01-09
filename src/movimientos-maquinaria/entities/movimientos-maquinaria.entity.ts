import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Maquinaria } from '../../maquinaria/entities/maquinaria.entity';

@Entity('movimiento_maquinaria')
export class MovimientoMaquinaria {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Maquinaria, maquinaria => maquinaria.movimientos, { eager: true })
  @JoinColumn({ name: 'maquinaria_id' })
  maquinaria: Maquinaria;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  fecha_registro: Date;

  @Column({ type: 'varchar', length: 30, default: 'Seleccione' })
  tipo_movimiento: 'Seleccione' | 'Ingreso' | 'Asignacion' | 'Alquiler' | 'Devolucion' | 'Mantenimiento' | 'Baja';

  @Column({ type: 'int', default: 1 })
  cantidad: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  costo_unitario?: number;

  @Column({ type: 'text', nullable: true })
  observacion?: string;
}
