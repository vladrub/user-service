import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ async: false })
export class Phone implements ValidatorConstraintInterface {
  validate(phone: string) {
    const re = /\+7\d{10}$/;
    return re.test(phone);
  }

  defaultMessage(args: ValidationArguments) {
    return `${args.property} is not valid`;
  }
}
