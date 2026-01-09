import { IsEmail, IsNotEmpty, MinLength, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreatePersonaDto } from '../../persona/dto/create-persona.dto';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @IsOptional()
  role?: string; // 'admin' | 'user'

  @IsOptional()
  @ValidateNested()
  @Type(() => CreatePersonaDto)
  persona?: CreatePersonaDto;
}
