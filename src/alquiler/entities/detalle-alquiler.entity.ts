import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { ContratoAlquiler } from './contrato-alquiler.entity';
import { Maquinaria } from '../../maquinaria/entities/maquinaria.entity';
import { EquiposPesados } from '../../equipos/entities/equipo.entity';

@Entity('detalle_alquiler_maquinaria')
export class DetalleAlquiler {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => ContratoAlquiler, contrato => contrato.detalles)
  @JoinColumn({ name: 'contrato_id' })
  contrato: ContratoAlquiler;

  @ManyToOne(() => Maquinaria, { nullable: true, eager: true })
  @JoinColumn({ name: 'maquinaria_id' })
  maquinaria?: Maquinaria;

  @ManyToOne(() => EquiposPesados, { nullable: true, eager: true })
  @JoinColumn({ name: 'equipo_id' })
  equipo?: EquiposPesados;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  costo_diario: number;

  @Column({ type: 'int' })
  dias: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  subtotal?: number;
}
