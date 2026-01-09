import { Test, TestingModule } from '@nestjs/testing';
import { MovimientosEquiposController } from './movimientos-equipos.controller';
import { MovimientosEquiposService } from './movimientos-equipos.service';

describe('MovimientosEquiposController', () => {
  let controller: MovimientosEquiposController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MovimientosEquiposController],
      providers: [MovimientosEquiposService],
    }).compile();

    controller = module.get<MovimientosEquiposController>(MovimientosEquiposController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
