import { IsOptional, IsInt, IsNumber } from 'class-validator';

export class CreateDetalleAlquilerDto {
  @IsOptional()
  @IsInt()
  maquinariaId?: number;

  @IsOptional()
  @IsInt()
  equipoId?: number;

  @IsNumber()
  costo_diario: number;

  @IsInt()
  dias: number;

  @IsOptional()
  @IsNumber()
  subtotal?: number;
}
