import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MovimientoMaquinariaService } from './movimientos-maquinaria.service';
import { MovimientoMaquinariaController } from './movimientos-maquinaria.controller';
import { MovimientoMaquinaria } from './entities/movimientos-maquinaria.entity';
import { Maquinaria } from '../maquinaria/entities/maquinaria.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MovimientoMaquinaria, Maquinaria])],
  controllers: [MovimientoMaquinariaController],
  providers: [MovimientoMaquinariaService],
  exports: [MovimientoMaquinariaService],
})
export class MovimientoMaquinariaModule {}
