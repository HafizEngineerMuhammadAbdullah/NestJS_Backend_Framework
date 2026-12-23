import { Test, TestingModule } from '@nestjs/testing';
import { MyuserController } from './myuser.controller.js';

describe('MyuserController', () => {
  let controller: MyuserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MyuserController],
    }).compile();

    controller = module.get<MyuserController>(MyuserController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
