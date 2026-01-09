import { Test, TestingModule } from '@nestjs/testing';
import { MaquinariaController } from './maquinaria.controller';
import { MaquinariaService } from './maquinaria.service';

describe('MaquinariaController', () => {
  let controller: MaquinariaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MaquinariaController],
      providers: [MaquinariaService],
    }).compile();

    controller = module.get<MaquinariaController>(MaquinariaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
