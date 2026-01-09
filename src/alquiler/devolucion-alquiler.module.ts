import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DevolucionAlquilerService } from './devolucion-alquiler.service';
import { DevolucionAlquilerController } from './devolucion-alquiler.controller';
import { DevolucionAlquiler } from './entities/devolucion-alquiler.entity';
import { DetalleAlquiler } from './entities/detalle-alquiler.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DevolucionAlquiler, DetalleAlquiler])],
  controllers: [DevolucionAlquilerController],
  providers: [DevolucionAlquilerService],
  exports: [DevolucionAlquilerService],
})
export class DevolucionAlquilerModule {}
