import { Module } from '@nestjs/common';
import { AdopterController } from './adopter.controller';
import { AdopterService } from './adopter.service';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [AdopterController],
  providers: [AdopterService, PrismaService],
})
export class AdopterModule {}
