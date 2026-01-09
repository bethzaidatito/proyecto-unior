import { IsInt, IsOptional, IsEnum, IsNumber, IsString, IsDateString } from 'class-validator';

export class CreateMovimientoEquipoDto {
  @IsInt()
  equipoId: number;

  @IsEnum(['Seleccione','Ingreso','Asignacion','Alquiler','Devolucion','Mantenimiento','Baja'])
  tipo_movimiento: 'Seleccione' | 'Ingreso' | 'Asignacion' | 'Alquiler' | 'Devolucion' | 'Mantenimiento' | 'Baja';

  @IsOptional()
  @IsDateString()
  fecha?: Date;

  @IsOptional()
  @IsInt()
  cantidad?: number;

  @IsOptional()
  @IsNumber()
  costo_unitario?: number;

  @IsOptional()
  @IsString()
  descripcion?: string;
}
