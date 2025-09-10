import { Catch } from '@nestjs/common';
import {
  ArgumentsHost,
  ExceptionFilter,
  HttpArgumentsHost,
} from '@nestjs/common/interfaces';

import { CustomException } from '../../infrastructure/exceptions/custom.exception';
import { LoggerErrorService } from '../../infrastructure/logger/loggerError.service';
import ToCustomExceptionMapper from '../mappers/toCustomException.mapper';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(private readonly loggerErrorService: LoggerErrorService) {}

  catch(exception: Error, host: ArgumentsHost): void {
    const context = host.switchToHttp();
    const customException = ToCustomExceptionMapper.map(exception);

    this.customErrorResponse(customException, context);
  }

  private customErrorResponse(
    exception: CustomException,
    context: HttpArgumentsHost,
  ) {
    const response = context.getResponse();
    const request = context.getRequest();

    this.loggerErrorService.logCustomException(exception);

    response.status(exception.getStatus()).json({
      data: [],
      errors: exception.getResponse(),
      debug: {
        stack: exception.getStack(),
        url: request.url,
        body: request.body,
        headers: request.headers,
      },
      time: 0,
    });
  }
}
