import {
  ValidationError,
  ValidationPipe,
  VersioningType,
} from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/allExceptions.filter';
import { RequestHeaderGuard } from './common/guards/requestHeader.guard';
import { ValidationErrorMapper } from './common/helpers/validationError.mapper';
import ToCustomExceptionMapper from './common/mappers/toCustomException.mapper';
import { ValidationException } from './infrastructure/exceptions/validation/validation.exception';
import { LoggerErrorService } from './infrastructure/logger/loggerError.service';
import { swaggerConfig } from './infrastructure/swagger/swagger.config';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    app.useGlobalPipes(
      new ValidationPipe({
        exceptionFactory: (validationErrors: ValidationError[] = []) => {
          const errors = ValidationErrorMapper(validationErrors);
          return new ValidationException(errors);
        },
      }),
    );

    const loggerErrorService = app.get<LoggerErrorService>(LoggerErrorService);
    app.useGlobalFilters(new AllExceptionsFilter(loggerErrorService));

    app.useGlobalGuards(new RequestHeaderGuard());
    app.setGlobalPrefix('api');

    app.enableVersioning({
      type: VersioningType.HEADER,
      header: 'X-Api-Version',
    });

    app.enableCors();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup('api/doc', app, document);

    await app.listen(3000);
  } catch (exception) {
    const loggerErrorService = new LoggerErrorService();
    const customException = ToCustomExceptionMapper.map(exception);

    loggerErrorService.logCustomException(customException);
  }
}

bootstrap();
