import { HttpStatus } from '@nestjs/common';

import { ErrorLevel } from 'src/core/exceptions';

import { CustomException } from '../custom.exception';
import { CustomErrorCode } from '../errorCodes';

export class UnknownException extends CustomException {
  constructor(error: Error) {
    super(
      {
        code: CustomErrorCode.UnknownException,
        message: error.message,
      },
      ErrorLevel.CRITICAL,
      HttpStatus.INTERNAL_SERVER_ERROR,
    );

    this.stack = error.stack;
  }
}
