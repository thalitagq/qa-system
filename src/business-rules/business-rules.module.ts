import { Module } from '@nestjs/common';
import { BusinessRuleController } from './business-rules.controller';
import { BusinessRuleService } from './business-rule.service';
import { RedisModule } from '../redis/redis.module';

@Module({
  imports: [RedisModule],
  controllers: [BusinessRuleController],
  providers: [BusinessRuleService],
})
export class BusinessRulesModule {}
