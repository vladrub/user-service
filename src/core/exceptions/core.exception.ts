import { CoreErrorCode } from './errorCodes';

export enum ErrorLevel {
  ERROR = 400,
  CRITICAL = 500,
  ALERT = 550,
  EMERGENCY = 600,
}

export class CoreException extends Error {
  errorCode: CoreErrorCode;
  errorLevel: ErrorLevel;

  constructor(
    message: string,
    errorLevel: ErrorLevel,
    errorCode: CoreErrorCode,
  ) {
    super(message);
    this.errorCode = errorCode;
    this.errorLevel = errorLevel;
  }
}
