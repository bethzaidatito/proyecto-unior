import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TecnicoService } from './tecnico.service';
import { TecnicoController } from './tecnico.controller';
import { Tecnico } from './entities/tecnico.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Tecnico])],
  providers: [TecnicoService],
  controllers: [TecnicoController],
  exports: [TecnicoService],
})
export class TecnicoModule {}
