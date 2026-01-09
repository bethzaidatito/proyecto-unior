import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MaquinariaService } from './maquinaria.service';
import { MaquinariaController } from './maquinaria.controller';
import { Maquinaria } from './entities/maquinaria.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Maquinaria])],
  controllers: [MaquinariaController],
  providers: [MaquinariaService],
  exports: [MaquinariaService],
})
export class MaquinariaModule {}
