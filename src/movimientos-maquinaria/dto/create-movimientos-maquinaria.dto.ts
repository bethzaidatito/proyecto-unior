import { IsInt, IsOptional, IsEnum, IsNumber, IsString, IsDateString } from 'class-validator';

export class CreateMovimientoMaquinariaDto {
  @IsInt()
  maquinariaId: number;

  @IsOptional()
  @IsDateString()
  fecha_registro?: Date;

  @IsEnum(['Seleccione','Ingreso','Asignacion','Alquiler','Devolucion','Mantenimiento','Baja'])
  tipo_movimiento: 'Seleccione' | 'Ingreso' | 'Asignacion' | 'Alquiler' | 'Devolucion' | 'Mantenimiento' | 'Baja';

  @IsOptional()
  @IsInt()
  cantidad?: number;

  @IsOptional()
  @IsNumber()
  costo_unitario?: number;

  @IsOptional()
  @IsString()
  observacion?: string;
}
