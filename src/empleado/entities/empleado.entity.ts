import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Persona } from '../../persona/entities/persona.entity';

@Entity('empleado')
export class Empleado {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Persona, { eager: true })
  @JoinColumn({ name: 'persona_id' })
  persona: Persona;

  @Column({ length: 50 })
  cargo: string;

  @Column({ length: 50, nullable: true })
  area?: string;

  @Column({ type: 'date', default: () => 'CURRENT_DATE' })
  fecha_ingreso: Date;

  @Column({ type: 'char', length: 1, default: 'R' })
  estado: 'R' | 'B'; // R: activo, B: baja

  @Column({ type: 'text', nullable: true })
  observaciones?: string;
}
