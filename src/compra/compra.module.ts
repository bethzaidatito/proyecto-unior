import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompraService } from './compra.service';
import { CompraController } from './compra.controller';
import { Compra } from './entities/compra.entity';
import { DetalleCompra } from './entities/detalle-compra.entity';
import { ProveedoresModule } from '../proveedores/proveedores.module';
import { MaquinariaModule } from '../maquinaria/maquinaria.module';
import { EquiposModule } from '../equipos/equipos.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Compra, DetalleCompra]),
    ProveedoresModule,
    MaquinariaModule,
    EquiposModule,
  ],
  controllers: [CompraController],
  providers: [CompraService],
  exports: [CompraService],
})
export class CompraModule {}
