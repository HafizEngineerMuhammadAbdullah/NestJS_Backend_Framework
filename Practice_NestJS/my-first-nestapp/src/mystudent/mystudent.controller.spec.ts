import { Test, TestingModule } from '@nestjs/testing';
import { MystudentController } from './mystudent.controller.js';

describe('MystudentController', () => {
  let controller: MystudentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MystudentController],
    }).compile();

    controller = module.get<MystudentController>(MystudentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
