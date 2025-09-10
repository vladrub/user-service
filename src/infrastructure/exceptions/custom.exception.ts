import { HttpException, HttpStatus } from '@nestjs/common';
import { v4 as UUID } from 'uuid';

import { CoreErrorCode, ErrorLevel } from 'src/core/exceptions';

import {
  CustomErrorCode,
  DatabaseErrorCode,
  ErrorMessage,
  ValidationErrorCode,
} from './errorCodes';

export type ErrorCode =
  | CoreErrorCode
  | ValidationErrorCode
  | CustomErrorCode
  | DatabaseErrorCode;

export interface Error {
  code: ErrorCode;
  message?: string;
}

export interface ICustomExceptionResponse {
  system_message: string;
  service_id: string;
  code: ErrorCode;
  id: typeof UUID;
}

export class CustomException extends HttpException {
  errorLevel: ErrorLevel;

  constructor(
    errors: Error[] | Error,
    errorLevel: ErrorLevel,
    httpStatus: HttpStatus,
  ) {
    const response = CustomException.generateResponse(errors);
    super(response, httpStatus);
    this.errorLevel = errorLevel;
  }

  private static generateResponse(errors: Error[] | Error) {
    if (!Array.isArray(errors)) errors = [errors];

    return errors.map((error) => {
      const errorMessage: string = error.message
        ? error.message
        : ErrorMessage[error.code];

      return {
        system_message: errorMessage,
        service_id: process.env.SERVICE_ID,
        code: error.code,
        id: UUID(),
      };
    });
  }

  getResponse(): ICustomExceptionResponse[] {
    return super.getResponse() as ICustomExceptionResponse[];
  }

  getStack() {
    if (!this.stack) return [];
    return this.stack.split('\n').map((str) => str.trim());
  }
}
