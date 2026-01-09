import { IsString, IsOptional, IsNumber, IsBoolean, IsInt } from 'class-validator';

export class CreateEquipoDto {
  @IsString()
  codigo: string;

  @IsString()
  nombre: string;

  @IsOptional()
  @IsString()
  categoria?: string;

  @IsOptional()
  @IsString()
  marca?: string;

  @IsOptional()
  @IsString()
  modelo?: string;

  @IsOptional()
  @IsInt()
  anio?: number;

  @IsOptional()
  @IsString()
  numero_serie?: string;

  @IsOptional()
  @IsString()
  chasis?: string;

  @IsOptional()
  @IsString()
  estado?: string;

  @IsOptional()
  @IsString()
  ubicacion?: string;

  @IsOptional()
  @IsNumber()
  valor_compra?: number;

  @IsOptional()
  @IsNumber()
  costo_promedio?: number;

  @IsOptional()
  @IsBoolean()
  disponible?: boolean;
}
