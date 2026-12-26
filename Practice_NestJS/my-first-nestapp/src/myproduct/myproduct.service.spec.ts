import { Test, TestingModule } from '@nestjs/testing';
import { MyproductService } from './myproduct.service.js';

describe('MyproductService', () => {
  let service: MyproductService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MyproductService],
    }).compile();

    service = module.get<MyproductService>(MyproductService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
