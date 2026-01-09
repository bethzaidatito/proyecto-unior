import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MovimientoEquipoService } from './movimientos-equipos.service';
import { MovimientoEquipoController } from './movimientos-equipos.controller';
import { MovimientoEquipo } from './entities/movimientos-equipo.entity';
import { EquiposPesados } from '../equipos/entities/equipo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MovimientoEquipo, EquiposPesados])],
  controllers: [MovimientoEquipoController],
  providers: [MovimientoEquipoService],
  exports: [MovimientoEquipoService],
})
export class MovimientoEquipoModule {}
