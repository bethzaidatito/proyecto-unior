import { IsString, IsOptional, IsNumber, IsBoolean, IsEnum, IsEmail, MaxLength } from 'class-validator';

export class CreateClienteDto {
  @IsString()
  @MaxLength(150)
  razon_social: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  dip?: string;

  @IsOptional()
  @IsEnum(['CI','NIT','PASAPORTE'])
  tipo_documento?: 'CI' | 'NIT' | 'PASAPORTE';

  @IsOptional()
  @IsString()
  @MaxLength(150)
  representante?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  telefono?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  direccion?: string;

  @IsOptional()
  @IsString()
  ciudad?: string;

  @IsOptional()
  @IsString()
  pais?: string;

  @IsOptional()
  @IsNumber()
  saldo_actual?: number;

  @IsOptional()
  @IsBoolean()
  estado?: boolean;

  @IsOptional()
  @IsString()
  observaciones?: string;
}
