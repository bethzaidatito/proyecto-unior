import { IsString, IsOptional, IsDateString, IsEnum, IsInt } from 'class-validator';

export class CreateEmpleadoDto {
  @IsInt()
  personaId: number;

  @IsString()
  cargo: string;

  @IsOptional()
  @IsString()
  area?: string;

  @IsOptional()
  @IsDateString()
  fecha_ingreso?: Date;

  @IsOptional()
  @IsEnum(['R','B'])
  estado?: 'R' | 'B';

  @IsOptional()
  @IsString()
  observaciones?: string;
}
