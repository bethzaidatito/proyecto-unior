import { IsString, IsNotEmpty, IsEmail, MaxLength, MinLength, IsInt, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre de usuario es obligatorio' })
  @MaxLength(50, { message: 'El usuario no puede exceder 50 caracteres' })
  username: string;

  @IsString()
  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  password: string;

  @IsInt({ message: 'El rol debe ser un número válido' })
  rolId: number;

  @IsOptional()
  @IsInt({ message: 'La persona debe ser un número válido' })
  personaId?: number;
}
