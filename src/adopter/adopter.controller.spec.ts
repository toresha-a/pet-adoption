import { Test, TestingModule } from '@nestjs/testing';
import { AdopterController } from './adopter.controller';

describe('AdopterController', () => {
  let controller: AdopterController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AdopterController],
    }).compile();

    controller = module.get<AdopterController>(AdopterController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
