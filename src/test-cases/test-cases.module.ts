import { Module } from '@nestjs/common';
import { TestCasesController } from './test-cases.controller';
import { TestCaseService } from './test-case.service';
import { RedisModule } from '../redis/redis.module';

@Module({
  imports: [RedisModule],
  controllers: [TestCasesController],
  providers: [TestCaseService],
})
export class TestCasesModule {}
