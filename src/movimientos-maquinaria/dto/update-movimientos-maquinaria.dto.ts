import { PartialType } from '@nestjs/mapped-types';
import { CreateMovimientoMaquinariaDto } from './create-movimientos-maquinaria.dto';

export class UpdateMovimientoMaquinariaDto extends PartialType(CreateMovimientoMaquinariaDto) {}
