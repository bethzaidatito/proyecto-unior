import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Maquinaria } from '../../maquinaria/entities/maquinaria.entity';
import { EquiposPesados } from '../../equipos/entities/equipo.entity';
import { Empleado } from '../../empleado/entities/empleado.entity';

@Entity('asignacion')
export class Asignacion {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Maquinaria, { nullable: true, eager: true })
  @JoinColumn({ name: 'maquinaria_id' })
  maquinaria?: Maquinaria;

  @ManyToOne(() => EquiposPesados, { nullable: true, eager: true })
  @JoinColumn({ name: 'equipo_id' })
  equipo?: EquiposPesados;

  @ManyToOne(() => Empleado, { eager: true })
  @JoinColumn({ name: 'empleado_id' })
  empleado: Empleado;

  @Column({ type: 'date', nullable: true })
  fecha_asignacion?: Date;

  @Column({ type: 'date', nullable: true })
  fecha_devolucion?: Date;

  @Column({ type: 'varchar', length: 20, default: 'Activa' })
  estado: 'Activa' | 'Finalizada';

  @Column({ type: 'text', nullable: true })
  observaciones?: string;
}
