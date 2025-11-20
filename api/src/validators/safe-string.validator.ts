import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
} from 'class-validator';
import * as validator from 'validator';

export function IsSafeString(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isSafeString',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (typeof value !== 'string') return true;

          if (/<script|javascript:|on\w+=|<\/script>/i.test(value)) {
            return false;
          }
          const sanitized = validator.escape(value);
          return true;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} contains potentially unsafe content`;
        },
      },
    });
  };
}
