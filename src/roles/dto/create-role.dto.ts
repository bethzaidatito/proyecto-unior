import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class CreateRoleDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del rol es obligatorio' })
  @MaxLength(50, { message: 'El nombre del rol no puede exceder 50 caracteres' })
  nombre: string;
}
