import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { MovimientoMaquinaria } from '../../movimientos-maquinaria/entities/movimientos-maquinaria.entity';

@Entity('maquinaria')
export class Maquinaria {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  codigo: string;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'varchar', length: 80, nullable: true })
  marca?: string;

  @Column({ type: 'varchar', length: 80, nullable: true })
  modelo?: string;

  @Column({ type: 'varchar', length: 80, nullable: true })
  numero_serie?: string;

  @Column({ type: 'varchar', length: 80, nullable: true })
  categoria?: string;

  @Column({ type: 'varchar', length: 80, nullable: true })
  ubicacion?: string;

  @Column({ type: 'varchar', length: 30, default: 'Seleccione' })
  estado: 'Seleccione' | 'Disponible' | 'Asignada' | 'Alquilada' | 'Mantenimiento' | 'Baja';

  @Column({ type: 'date', nullable: true })
  fecha_adquisicion?: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  valor_adquisicion?: number;

  @Column({ type: 'int', default: 1 })
  stock_actual: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  costo_promedio: number;

  @OneToMany(() => MovimientoMaquinaria, movimiento => movimiento.maquinaria)
  movimientos: MovimientoMaquinaria[];
}
