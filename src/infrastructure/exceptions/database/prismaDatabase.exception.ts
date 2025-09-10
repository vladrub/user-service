import { HttpStatus } from '@nestjs/common';
import {
  PrismaClientInitializationError,
  PrismaClientKnownRequestError,
  PrismaClientRustPanicError,
  PrismaClientUnknownRequestError,
  PrismaClientValidationError,
} from '@prisma/client/runtime/library';

import { ErrorLevel } from 'src/core/exceptions';

import { CustomException } from '../custom.exception';
import { DatabaseErrorCode } from '../errorCodes';

export type PrismaError =
  | PrismaClientKnownRequestError
  | PrismaClientUnknownRequestError
  | PrismaClientRustPanicError
  | PrismaClientInitializationError
  | PrismaClientValidationError;

export class PrismaDatabaseException extends CustomException {
  constructor(prismaError: PrismaError) {
    let code = DatabaseErrorCode.PrismaUnknownError;

    if (prismaError instanceof PrismaClientKnownRequestError) {
      code = DatabaseErrorCode[prismaError.code]
        ? DatabaseErrorCode[prismaError.code]
        : DatabaseErrorCode.PrismaUnknownError;
    }

    if (prismaError instanceof PrismaClientUnknownRequestError) {
      code = DatabaseErrorCode.PrismaClientUnknownRequestError;
    }

    if (prismaError instanceof PrismaClientRustPanicError) {
      code = DatabaseErrorCode.PrismaClientRustPanicError;
    }

    if (prismaError instanceof PrismaClientInitializationError) {
      code = DatabaseErrorCode.PrismaClientInitializationError;
    }

    if (prismaError instanceof PrismaClientValidationError) {
      code = DatabaseErrorCode.PrismaClientValidationError;
    }

    super(
      {
        code,
        message: PrismaDatabaseException.getShortMessage(prismaError.message),
      },
      ErrorLevel.ALERT,
      HttpStatus.INTERNAL_SERVER_ERROR,
    );

    this.stack = prismaError.stack;
  }

  private static getShortMessage(message: string): string {
    const shortMessage = message.substring(message.indexOf('→'));

    return shortMessage
      .substring(shortMessage.indexOf('\n'))
      .replace(/\n/g, '')
      .trim();
  }
}
