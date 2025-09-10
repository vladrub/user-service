import { HttpStatus } from '@nestjs/common';

import { ErrorLevel } from 'src/core/exceptions';

import { ValidationCodeNotFoundException } from './validationCodeNotFound.exception';
import { CustomException, Error } from '../custom.exception';
import { ValidationErrorCode } from '../errorCodes';

export class ValidationException extends CustomException {
  constructor(
    constraints: {
      message: string;
      code: string;
    }[],
  ) {
    const constraintWithoutCodes: { message: string; code: string }[] = [];

    const errors: Error[] = constraints.map((constraint) => {
      const errorMessage: string = constraint.message;
      const errorCode: number = ValidationErrorCode[constraint.code]
        ? ValidationErrorCode[constraint.code]
        : 0;

      if (errorCode == 0) {
        constraintWithoutCodes.push(constraint);
      }

      return {
        code: errorCode,
        message: errorMessage,
      };
    });

    if (constraintWithoutCodes.length > 0) {
      throw new ValidationCodeNotFoundException(constraintWithoutCodes);
    }

    super(errors, ErrorLevel.ERROR, HttpStatus.BAD_REQUEST);
  }
}
