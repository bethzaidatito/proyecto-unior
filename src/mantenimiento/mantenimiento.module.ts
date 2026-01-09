import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MantenimientoService } from './mantenimiento.service';
import { MantenimientoController } from './mantenimiento.controller';
import { MantenimientoEquipos } from '../mantenimiento/entities/mantenimiento.entity';
import { Maquinaria } from '../maquinaria/entities/maquinaria.entity';
import { EquiposPesados } from '../equipos/entities/equipo.entity';
import { Tecnico } from '../tecnico/entities/tecnico.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MantenimientoEquipos, Maquinaria, EquiposPesados, Tecnico])],
  controllers: [MantenimientoController],
  providers: [MantenimientoService],
  exports: [MantenimientoService],
})
export class MantenimientoModule {}
