import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { MovimientoEquipo } from '../../movimientos-equipos/entities/movimientos-equipo.entity';
import { Asignacion } from '../../asignacion/entities/asignacion.entity';
import { DetalleAlquiler } from '../../alquiler/entities/detalle-alquiler.entity';
import { MantenimientoEquipos } from '../../mantenimiento/entities/mantenimiento.entity';
import { ConsumoMaquinaria } from '../../consumo/entities/consumo-maquinaria.entity';

@Entity('equipos_pesados')
export class EquiposPesados {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50, unique: true })
  codigo: string;

  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @Column({ type: 'varchar', length: 80, nullable: true })
  categoria?: string;

  @Column({ type: 'varchar', length: 80, nullable: true })
  marca?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  modelo?: string;

  @Column({ type: 'int', nullable: true })
  anio?: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  numero_serie?: string;

  @Column({ type: 'varchar', length: 70, nullable: true })
  chasis?: string;

  @Column({ type: 'varchar', length: 80, nullable: true })
  estado?: string;

  @Column({ type: 'varchar', length: 80, nullable: true })
  ubicacion?: string;

  @Column({ type: 'numeric', precision: 12, scale: 2, nullable: true })
  valor_compra?: number;

  @Column({ type: 'numeric', precision: 12, scale: 2, default: 0 })
  costo_promedio: number;

  @Column({ type: 'boolean', default: true })
  disponible: boolean;

  @OneToMany(() => MovimientoEquipo, movimiento => movimiento.equipo)
  movimientos: MovimientoEquipo[];

  @OneToMany(() => Asignacion, asignacion => asignacion.equipo)
  asignaciones: Asignacion[];

  @OneToMany(() => DetalleAlquiler, detalle => detalle.equipo)
  detallesAlquiler: DetalleAlquiler[];

  @OneToMany(() => MantenimientoEquipos, mantenimiento => mantenimiento.equipo)
  mantenimientos: MantenimientoEquipos[];

  @OneToMany(() => ConsumoMaquinaria, consumo => consumo.equipo)
  consumos: ConsumoMaquinaria[];
}
