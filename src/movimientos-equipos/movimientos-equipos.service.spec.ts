import { Test, TestingModule } from '@nestjs/testing';
import { MovimientosEquiposService } from './movimientos-equipos.service';

describe('MovimientosEquiposService', () => {
  let service: MovimientosEquiposService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MovimientosEquiposService],
    }).compile();

    service = module.get<MovimientosEquiposService>(MovimientosEquiposService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
