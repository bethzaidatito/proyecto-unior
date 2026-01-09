import { IsString, IsOptional, IsEnum, IsNumber, IsInt, IsDateString } from 'class-validator';

export class CreateMaquinariaDto {
  @IsString()
  codigo: string;

  @IsString()
  nombre: string;

  @IsOptional()
  @IsString()
  marca?: string;

  @IsOptional()
  @IsString()
  modelo?: string;

  @IsOptional()
  @IsString()
  numero_serie?: string;

  @IsOptional()
  @IsString()
  categoria?: string;

  @IsOptional()
  @IsString()
  ubicacion?: string;

  @IsOptional()
  @IsEnum(['Seleccione','Disponible','Asignada','Alquilada','Mantenimiento','Baja'])
  estado?: 'Seleccione' | 'Disponible' | 'Asignada' | 'Alquilada' | 'Mantenimiento' | 'Baja';

  @IsOptional()
  @IsDateString()
  fecha_adquisicion?: Date;

  @IsOptional()
  @IsNumber()
  valor_adquisicion?: number;

  @IsOptional()
  @IsInt()
  stock_actual?: number;

  @IsOptional()
  @IsNumber()
  costo_promedio?: number;
}
