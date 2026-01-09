import { Test, TestingModule } from '@nestjs/testing';
import { MaquinariaService } from './maquinaria.service';

describe('MaquinariaService', () => {
  let service: MaquinariaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MaquinariaService],
    }).compile();

    service = module.get<MaquinariaService>(MaquinariaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
