import { Module } from '@nestjs/common';

import { WaitListResolver } from './resolver/waitList.resolver';

@Module({
  imports: [],
  providers: [WaitListResolver],
  controllers: [],
})
export class WaitListModule {}
