import { Module } from '@nestjs/common';

import { WaitListResolver } from './resolver/waitList.resolver';
import { WaitlistService } from './services/waitlist.service';

@Module({
  imports: [],
  providers: [WaitListResolver,WaitlistService],
  controllers: [],
})
export class WaitListModule {}
