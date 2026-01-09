import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AsignacionService } from './asignacion.service';
import { AsignacionController } from './asignacion.controller';
import { Asignacion } from './entities/asignacion.entity';
import { Empleado } from '../empleado/entities/empleado.entity';
import { Maquinaria } from '../maquinaria/entities/maquinaria.entity';
import { EquiposPesados } from '../equipos/entities/equipo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Asignacion, Empleado, Maquinaria, EquiposPesados])],
  controllers: [AsignacionController],
  providers: [AsignacionService],
  exports: [AsignacionService],
})
export class AsignacionModule {}
