import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { DetalleCompra } from './detalle-compra.entity';
import { Proveedor } from '../../proveedores/entities/proveedore.entity';

@Entity('compra')
export class Compra {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Proveedor, { eager: true })
  @JoinColumn({ name: 'proveedor_id' })
  proveedor: Proveedor;

  @OneToMany(() => DetalleCompra, (detalle) => detalle.compra, { cascade: true })
  detalles: DetalleCompra[];

  @Column({ type: 'varchar', length: 20, default: 'Registrada' })
  estado: string;

  @Column({ type: 'date', nullable: true })
  fecha?: Date;
}
