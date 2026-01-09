import { IsInt, IsOptional, IsNumber } from 'class-validator';

export class CreateDetalleCompraDto {
  @IsOptional()
  @IsInt()
  maquinariaId?: number;

  @IsOptional()
  @IsInt()
  equipoId?: number;

  @IsInt()
  cantidad: number;

  @IsNumber()
  costo_unitario: number;

  @IsOptional()
  @IsNumber()
  subtotal?: number;
}
