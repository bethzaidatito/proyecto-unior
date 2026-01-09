import { PartialType } from '@nestjs/mapped-types';
import { CreateMovimientoEquipoDto } from './create-movimientos-equipo.dto';

export class UpdateMovimientoEquipoDto extends PartialType(CreateMovimientoEquipoDto) {}
