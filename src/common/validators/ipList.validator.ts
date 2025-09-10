import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ async: false })
export class IpList implements ValidatorConstraintInterface {
  validate(value: string) {
    if (!value) return false;
    const regex = /^(?:\d{1,3}\.){3}\d{1,3}(?:,\s*(?:\d{1,3}\.){3}\d{1,3})*$/; // TODO Регулярное выражение проверяет IPv4

    const arrayIps = value.split(',');

    return arrayIps.every((elem) => regex.test(elem));
  }

  defaultMessage(args: ValidationArguments) {
    return `${args.property} is not valid IPs list`;
  }
}
