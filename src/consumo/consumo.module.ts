import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConsumoService } from './consumo.service';
import { ConsumoController } from './consumo.controller';
import { ConsumoMaquinaria } from './entities/consumo-maquinaria.entity';
import { EquiposPesados } from '../equipos/entities/equipo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ConsumoMaquinaria, EquiposPesados])],
  controllers: [ConsumoController],
  providers: [ConsumoService],
  exports: [ConsumoService],
})
export class ConsumoModule {}
