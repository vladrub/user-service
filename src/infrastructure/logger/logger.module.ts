import { Global, Module } from '@nestjs/common';

import LoggerService from 'src/core/services/logger.service';

import { WinstonLoggerService } from './logger.service';
import { LoggerErrorService } from './loggerError.service';

@Global()
@Module({
  providers: [
    LoggerErrorService,
    {
      provide: LoggerService,
      useClass: WinstonLoggerService,
    },
  ],
  exports: [
    LoggerErrorService,
    {
      provide: LoggerService,
      useClass: WinstonLoggerService,
    },
  ],
})
export class LoggerModule {}
