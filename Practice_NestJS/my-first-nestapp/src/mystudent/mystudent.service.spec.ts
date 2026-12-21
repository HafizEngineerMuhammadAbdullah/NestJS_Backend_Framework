import { Test, TestingModule } from '@nestjs/testing';
import { MystudentService } from './mystudent.service.js';

describe('MystudentService', () => {
  let service: MystudentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MystudentService],
    }).compile();

    service = module.get<MystudentService>(MystudentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
