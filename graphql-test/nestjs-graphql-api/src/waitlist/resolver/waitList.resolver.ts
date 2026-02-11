import { BadRequestException, Logger, Res, UseGuards } from '@nestjs/common';
import {
  Resolver,
  Query,
  Args,
  Int,
  Mutation,
  ResolveField,
  Parent,
  InputType,
  Context 
} from '@nestjs/graphql';
import { WaitListType } from 'src/waitlist/objectType/waitList.types';
import { WaitListInput } from '../inputType/waitList.input';
import type { Response } from 'express';
import  * as validator  from 'validator';
import { WaitlistService } from '../services/waitlist.service';




@Resolver(() => WaitListType)
export class WaitListResolver {

  constructor(private readonly waitlistService: WaitlistService) {}
  private readonly logger = new Logger(WaitListResolver.name);

   @Query(() => WaitListType, { name: 'getWaitlistStatus' })
  public async getWaitlistStatus(@Args('req') req: WaitListInput): Promise<WaitListType> {
   const { email } = req;
   this.logger.debug(`@Query(() => WaitListType, { name: 'getWaitlistStatus' })`);
   const status = this.waitlistService.getWaitlistStatus(email);
     if (status !== false) {
      return await { status } as WaitListType;
     }
    throw new BadRequestException('Email not found in waitlist');
  }

  

  @Mutation(() => WaitListType, { name: 'toWaitlist' })
  // @UseGuards(AuthGuardJwtGql)
  public async ToWaitlist(@Args('req') req: WaitListInput ) {
    this.logger.debug(`@Mutation(() => WaitListType, { name: 'toWaitlist' })`);    
    const { email } = req;
    const isAdded = this.waitlistService.addToWaitlist(email);
    if (isAdded) {
      const status = this.waitlistService.getWaitlistStatus(email);
      return await { status } as WaitListType;
    }
    throw new BadRequestException('Failed to add email to waitlist email already exists');
  
  }
 
}
