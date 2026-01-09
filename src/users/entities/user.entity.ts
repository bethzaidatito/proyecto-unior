import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Persona } from '../../persona/entities/persona.entity';
import { Role } from '../../roles/entities/role.entity';

@Entity('usuario')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string;

  // Guardamos el role como string para JWT
  @Column({ default: 'user' })
  role: string;

  // Relación con la tabla roles
  @ManyToOne(() => Role, { eager: true, nullable: true })
  @JoinColumn({ name: 'rol_id' })
  roleEntity?: Role;

  // Relación opcional con persona
  @ManyToOne(() => Persona, { nullable: true, eager: true })
  @JoinColumn({ name: 'persona_id' })
  persona?: Persona;
}
