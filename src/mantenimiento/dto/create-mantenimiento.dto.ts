import { IsOptional, IsInt, IsEnum, IsDateString, IsNumber, IsString } from 'class-validator';

export class CreateMantenimientoDto {
  @IsOptional()
  @IsInt()
  maquinariaId?: number;

  @IsOptional()
  @IsInt()
  equipoId?: number;

  @IsOptional()
  @IsInt()
  tecnicoId?: number;

  @IsOptional()
  @IsDateString()
  fecha_programada?: Date;

  @IsOptional()
  @IsDateString()
  fecha_realizacion?: Date;

  @IsEnum(['Seleccione','Preventivo','Correctivo','Predictivo'])
  tipo_mantenimiento: 'Seleccione' | 'Preventivo' | 'Correctivo' | 'Predictivo';

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsNumber()
  costo?: number;

  @IsOptional()
  @IsEnum(['Programado','En Proceso','Finalizado'])
  estado?: 'Programado' | 'En Proceso' | 'Finalizado';
}
