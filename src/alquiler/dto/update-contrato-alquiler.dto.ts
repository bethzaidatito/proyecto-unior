import { PartialType } from '@nestjs/mapped-types';
import { CreateContratoAlquilerDto } from './create-contrato-alquiler.dto';

export class UpdateContratoAlquilerDto extends PartialType(CreateContratoAlquilerDto) {}
