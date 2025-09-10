import { HttpStatus } from '@nestjs/common';

import { CoreException } from 'src/core/exceptions';

import { CustomException } from '../custom.exception';

export enum HttpStatusCodes {
  PhoneIsIncorrectException = HttpStatus.BAD_REQUEST,
  UserNotFoundException = HttpStatus.NOT_FOUND,
  UserAlreadyRegisteredException = HttpStatus.BAD_REQUEST,
  VerifyCodeAlreadyUsedException = HttpStatus.BAD_REQUEST,
  VerifyCodeCheckLimitExceededException = HttpStatus.BAD_REQUEST,
  VerifyCodeIsIncorrectException = HttpStatus.BAD_REQUEST,
  VerifyCodeSendingLimitExceededException = HttpStatus.BAD_REQUEST,
  TimeToCheckVerifyCodeExceededException = HttpStatus.BAD_REQUEST,
  TimeToSendVerifyCodeAgainDidNotComeException = HttpStatus.BAD_REQUEST,
}

export class NestCoreException extends CustomException {
  constructor(coreException: CoreException) {
    const exceptionClassName = coreException.constructor.name;

    const httpStatusCode = HttpStatusCodes[exceptionClassName]
      ? HttpStatusCodes[exceptionClassName]
      : HttpStatus.BAD_REQUEST;

    super(
      {
        code: coreException.errorCode,
        message: coreException.message,
      },
      coreException.errorLevel,
      httpStatusCode as HttpStatus,
    );

    this.stack = coreException.stack;
  }
}
