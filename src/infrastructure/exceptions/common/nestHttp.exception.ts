import { HttpException, HttpStatus } from '@nestjs/common';

import { ErrorLevel } from 'src/core/exceptions';

import { CustomException } from '../custom.exception';
import { CustomErrorCode } from '../errorCodes';

export class NestHttpException extends CustomException {
  constructor(httpException: HttpException) {
    super(
      {
        code: CustomErrorCode.UnknownException,
        message: httpException.message,
      },
      ErrorLevel.ERROR,
      HttpStatus.INTERNAL_SERVER_ERROR,
    );

    this.stack = httpException.stack;
  }
}
