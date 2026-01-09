import { IsInt, IsDateString, IsArray, ValidateNested, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateDetalleAlquilerDto } from './create-detalle-alquiler.dto';

export class CreateContratoAlquilerDto {
  @IsInt()
  clienteId: number;

  @IsDateString()
  fecha_inicio: Date;

  @IsDateString()
  fecha_fin: Date;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateDetalleAlquilerDto)
  detalles?: CreateDetalleAlquilerDto[];
}
