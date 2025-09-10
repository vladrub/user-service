import { HttpStatus } from '@nestjs/common';

import { ErrorLevel } from 'src/core/exceptions';

import { CustomException, Error } from '../custom.exception';
import { CustomErrorCode } from '../errorCodes';

export class ValidationCodeNotFoundException extends CustomException {
  constructor(
    constraints: {
      message: string;
      code: string;
    }[],
  ) {
    const errors: Error[] = constraints.map((constraint) => {
      return {
        code: CustomErrorCode.ValidationCodeNotFound,
        message: `Validation code ${constraint.code} not found`,
      };
    });

    super(errors, ErrorLevel.ERROR, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}
