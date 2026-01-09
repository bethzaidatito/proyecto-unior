import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EquiposPesados } from '../../equipos/entities/equipo.entity';

@Entity('consumo_maquinaria')
export class ConsumoMaquinaria {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => EquiposPesados, equipo => equipo.consumos, { eager: true })
  @JoinColumn({ name: 'equipo_id' })
  equipo: EquiposPesados;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  fecha_registro: Date;

  @Column({ type: 'numeric', precision: 8, scale: 2, nullable: true })
  horas_uso?: number;

  @Column({ type: 'numeric', precision: 8, scale: 2, nullable: true })
  combustible_litros?: number;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  kilometraje?: number;

  @Column({ type: 'numeric', precision: 12, scale: 2, nullable: true })
  costo_combustible?: number;

  @Column({ type: 'text', nullable: true })
  observaciones?: string;
}
