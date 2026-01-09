import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlquilerService } from './alquiler.service';
import { AlquilerController } from './alquiler.controller';
import { ContratoAlquiler } from './entities/contrato-alquiler.entity';
import { DetalleAlquiler } from './entities/detalle-alquiler.entity';
import { ClienteModule } from '../cliente/cliente.module';
import { MaquinariaModule } from '../maquinaria/maquinaria.module';
import { EquiposModule } from '../equipos/equipos.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ContratoAlquiler, DetalleAlquiler]),
    ClienteModule,
    MaquinariaModule,
    EquiposModule,
  ],
  controllers: [AlquilerController],
  providers: [AlquilerService],
  exports: [AlquilerService],
})
export class AlquilerModule {}
