import { ValidationError } from '@nestjs/common';

export const ValidationErrorMapper = (validationErrors: ValidationError[]) => {
  const errors: {
    message: string;
    code: string;
  }[] = [];

  validationErrors.forEach((validationError) => {
    if (!validationError.constraints) return;
    Object.keys(validationError.constraints).forEach((constraint) => {
      errors.push({
        message: validationError.constraints![constraint],
        code:
          validationError.target!.constructor.name +
          '__' +
          validationError.property +
          '_' +
          constraint,
      });
    });
  });

  return errors;
};
