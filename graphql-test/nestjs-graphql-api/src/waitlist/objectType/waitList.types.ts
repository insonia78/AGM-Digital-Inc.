import { Field, Int, registerEnumType, ObjectType } from '@nestjs/graphql';



@ObjectType()
export class WaitListType {
  
  @Field(() => Int, { nullable: true })
  status: number;

  

}