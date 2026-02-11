import { ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments, ValidationOptions, registerDecorator } from 'class-validator';
import { Injectable, Logger } from '@nestjs/common';
import  * as validator  from 'validator';


export function IsEmailUnique(property: string,
  validationOptions?: ValidationOptions,) {
   
  return function (object:any, propertyName: string) {
    registerDecorator({
      name: 'IsEmailUnique',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {

        validate(value: any, { object }: ValidationArguments) {
           return validator.isEmail(value);  
         },

        defaultMessage(args: ValidationArguments) {
          return 'Email "$value" is not valid';
        }
      }, // Link to your constraint class
    });
  };
}