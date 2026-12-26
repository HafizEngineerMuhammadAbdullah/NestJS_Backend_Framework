import { Test, TestingModule } from '@nestjs/testing';
import { MyproductController } from './myproduct.controller.js';

describe('MyproductController', () => {
  let controller: MyproductController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MyproductController],
    }).compile();

    controller = module.get<MyproductController>(MyproductController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
