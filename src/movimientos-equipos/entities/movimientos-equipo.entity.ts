import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EquiposPesados } from '../../equipos/entities/equipo.entity';

@Entity('movimientos_equipo')
export class MovimientoEquipo {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => EquiposPesados, equipo => equipo.movimientos, { eager: true })
  @JoinColumn({ name: 'equipo_id' })
  equipo: EquiposPesados;

  @Column({ type: 'varchar', length: 50, default: 'Seleccione' })
  tipo_movimiento: 'Seleccione' | 'Ingreso' | 'Asignacion' | 'Alquiler' | 'Devolucion' | 'Mantenimiento' | 'Baja';

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha: Date;

  @Column({ type: 'int', default: 1 })
  cantidad: number;

  @Column({ type: 'numeric', precision: 12, scale: 2, nullable: true })
  costo_unitario?: number;

  @Column({ type: 'text', nullable: true })
  descripcion?: string;
}
