import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PagoAlquilerService } from './pago-alquiler.service';
import { PagoAlquilerController } from './pago-alquiler.controller';
import { PagoAlquiler } from './entities/pago-alquiler.enity';
import { ContratoAlquiler } from './entities/contrato-alquiler.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PagoAlquiler, ContratoAlquiler])],
  controllers: [PagoAlquilerController],
  providers: [PagoAlquilerService],
  exports: [PagoAlquilerService],
})
export class PagoAlquilerModule {}
