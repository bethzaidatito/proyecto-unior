import { Test, TestingModule } from '@nestjs/testing';
import { MovimientosMaquinariaService } from './movimientos-maquinaria.service';

describe('MovimientosMaquinariaService', () => {
  let service: MovimientosMaquinariaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MovimientosMaquinariaService],
    }).compile();

    service = module.get<MovimientosMaquinariaService>(MovimientosMaquinariaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
