import { HttpException } from '@nestjs/common';
import {
  PrismaClientInitializationError,
  PrismaClientKnownRequestError,
  PrismaClientRustPanicError,
  PrismaClientUnknownRequestError,
  PrismaClientValidationError,
} from '@prisma/client/runtime/library';

import { CoreException } from 'src/core/exceptions';
import { NestCoreException } from 'src/infrastructure/exceptions/common/nestCoreException';
import { NestHttpException } from 'src/infrastructure/exceptions/common/nestHttp.exception';
import { UnknownException } from 'src/infrastructure/exceptions/common/unknownException';
import { CustomException } from 'src/infrastructure/exceptions/custom.exception';
import { PrismaDatabaseException } from 'src/infrastructure/exceptions/database/prismaDatabase.exception';
export type PrismaError =
  | PrismaClientKnownRequestError
  | PrismaClientUnknownRequestError
  | PrismaClientRustPanicError
  | PrismaClientInitializationError
  | PrismaClientValidationError;

export default class ToCustomExceptionMapper {
  static map(exception: Error): CustomException {
    if (exception instanceof CoreException) {
      return new NestCoreException(exception);
    } else if (exception instanceof CustomException) {
      return exception;
    } else if (
      exception instanceof PrismaClientKnownRequestError ||
      exception instanceof PrismaClientUnknownRequestError ||
      exception instanceof PrismaClientRustPanicError ||
      exception instanceof PrismaClientInitializationError ||
      exception instanceof PrismaClientValidationError
    ) {
      return new PrismaDatabaseException(exception);
    } else if (exception instanceof HttpException) {
      return new NestHttpException(exception);
    } else {
      return new UnknownException(exception);
    }
  }
}
