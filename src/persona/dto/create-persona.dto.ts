import { IsString, IsOptional, IsDateString, Length, Matches } from 'class-validator';

export class CreatePersonaDto {
  @IsString()
  nombres: string;

  @IsString()
  apellido_paterno: string;

  @IsOptional()
  @IsString()
  apellido_materno?: string;

  @IsString()
  ci: string;

  @IsOptional()
  @IsString()
  telefono?: string;

  @IsOptional()
  @IsString()
  direccion?: string;

  @IsOptional()
  @IsDateString()
  fecha_nacimiento?: Date;

  @IsOptional()
  @Matches(/^[MF]$/)
  genero?: 'M' | 'F';
}
