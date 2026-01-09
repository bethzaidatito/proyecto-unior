import { IsInt, IsOptional, IsEnum, IsDateString, IsString } from 'class-validator';

export enum EstadoAsignacion {
  ACTIVA = 'Activa',
  FINALIZADA = 'Finalizada',
}

export class CreateAsignacionDto {
  @IsOptional()
  @IsInt()
  maquinariaId?: number;

  @IsOptional()
  @IsInt()
  equipoId?: number;

  @IsInt()
  empleadoId: number;

  @IsOptional()
  @IsDateString()
  fecha_asignacion?: string;

  @IsOptional()
  @IsDateString()
  fecha_devolucion?: string;

  @IsOptional()
  @IsEnum(EstadoAsignacion)
  estado?: EstadoAsignacion;

  @IsOptional()
  @IsString()
  observaciones?: string;
}
