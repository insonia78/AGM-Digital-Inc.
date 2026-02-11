import { Logger, Res, UseGuards } from '@nestjs/common';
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




@Resolver(() => WaitListType)
export class WaitListResolver {
  private readonly logger = new Logger(WaitListResolver.name);

   @Query(() => WaitListType, { name: 'getWaitlistStatus' })
  public async getWaitlistStatus(@Args('req') req: WaitListInput): Promise<WaitListType> {
    this.logger.debug(`@Query getWaitlistStatus was called with email: ${validator.isEmail(req?.email)}`);
    
    return await { status: 1 } as WaitListType;
  }

  

  @Mutation(() => WaitListType, { name: 'toWaitlist' })
  // @UseGuards(AuthGuardJwtGql)
  public async ToWaitlist(@Args('req') req: WaitListInput ) : Promise<WaitListType> {
                          
    return { status: 1 } as WaitListType;
  
  }
 
}
