import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Maquinaria } from '../../maquinaria/entities/maquinaria.entity';
import { EquiposPesados } from '../../equipos/entities/equipo.entity';
import { Tecnico } from '../../tecnico/entities/tecnico.entity';

@Entity('mantenimiento_equipos')
export class MantenimientoEquipos {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Maquinaria, { nullable: true })
  @JoinColumn({ name: 'maquinaria_id' })
  maquinaria?: Maquinaria;

  @ManyToOne(() => EquiposPesados, { nullable: true })
  @JoinColumn({ name: 'equipo_id' })
  equipo?: EquiposPesados;

  @ManyToOne(() => Tecnico, { nullable: true })
  @JoinColumn({ name: 'tecnico_id' })
  tecnico?: Tecnico;

  @Column({ type: 'date', nullable: true })
  fecha_programada?: Date;

  @Column({ type: 'date', nullable: true })
  fecha_realizacion?: Date;

  @Column({ type: 'varchar', length: 20, default: 'Seleccione' })
  tipo_mantenimiento: 'Seleccione' | 'Preventivo' | 'Correctivo' | 'Predictivo';

  @Column({ type: 'text', nullable: true })
  descripcion?: string;

  @Column({ type: 'numeric', precision: 12, scale: 2, nullable: true })
  costo?: number;

  @Column({ type: 'varchar', length: 20, default: 'Programado' })
  estado: 'Programado' | 'En Proceso' | 'Finalizado';
}
