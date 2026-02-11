import { InputType, Field } from '@nestjs/graphql';
import { IsEnum, IsNotEmpty, MinLength } from 'class-validator';
import { IsEmailUnique } from 'src/decoretors/is-email.constraint';




@InputType()
export class WaitListInput {
  
  @Field()
  @IsNotEmpty()
  @IsEmailUnique('Email is already in use')
  email: string;

  
}
