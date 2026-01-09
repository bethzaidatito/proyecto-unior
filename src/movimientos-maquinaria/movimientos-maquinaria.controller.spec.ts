import { Test, TestingModule } from '@nestjs/testing';
import { MovimientosMaquinariaController } from './movimientos-maquinaria.controller';
import { MovimientosMaquinariaService } from './movimientos-maquinaria.service';

describe('MovimientosMaquinariaController', () => {
  let controller: MovimientosMaquinariaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MovimientosMaquinariaController],
      providers: [MovimientosMaquinariaService],
    }).compile();

    controller = module.get<MovimientosMaquinariaController>(MovimientosMaquinariaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
