import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Compra } from './compra.entity';
import { Maquinaria } from '../../maquinaria/entities/maquinaria.entity';
import { EquiposPesados } from '../../equipos/entities/equipo.entity';

@Entity('detalle_compra')
export class DetalleCompra {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Compra, (compra) => compra.detalles, { eager: false })
  @JoinColumn({ name: 'compra_id' })
  compra: Compra;

  @ManyToOne(() => Maquinaria, { nullable: true, eager: true })
  @JoinColumn({ name: 'maquinaria_id' })
  maquinaria?: Maquinaria;

  @ManyToOne(() => EquiposPesados, { nullable: true, eager: true })
  @JoinColumn({ name: 'equipo_id' })
  equipo?: EquiposPesados;

  @Column('int')
  cantidad: number;

  @Column('decimal')
  costo_unitario: number;

  @Column('decimal', { nullable: true })
  subtotal?: number;
}
