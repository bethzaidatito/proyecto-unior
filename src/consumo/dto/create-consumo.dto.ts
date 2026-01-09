import { IsInt, IsOptional, IsNumber, IsDateString, IsString } from 'class-validator';

export class CreateConsumoDto {
  @IsInt()
  equipoId: number;

  @IsOptional()
  @IsDateString()
  fecha_registro?: Date;

  @IsOptional()
  @IsNumber()
  horas_uso?: number;

  @IsOptional()
  @IsNumber()
  combustible_litros?: number;

  @IsOptional()
  @IsNumber()
  kilometraje?: number;

  @IsOptional()
  @IsNumber()
  costo_combustible?: number;

  @IsOptional()
  @IsString()
  observaciones?: string;
}
