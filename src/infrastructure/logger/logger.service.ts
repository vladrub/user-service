import { Inject } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';

import LoggerService from 'src/core/services/logger.service';

import { LogMessageContext, logger } from './winston.config';

export class WinstonLoggerService implements LoggerService {
  constructor(@Inject(REQUEST) private readonly request: Request) {}

  log(message: string, context?: string) {
    this._log('info', message, context);
  }

  info(message: string, context?: string): void {
    this._log('info', message, context);
  }

  warn(message: string, context?: string) {
    this._log('warn', message, context);
  }

  debug(message: string, context?: string) {
    this._log('debug', message, context);
  }

  private async _log(level: string, message: string, context?: string) {
    const { method, body, url } = this.request || {};

    const loggerContext: LogMessageContext = {
      body: body,
      method: method,
      url: url,
      context: context,
    };

    logger.log(level, message, {
      channel: 'app',
      context: loggerContext,
      extra: null,
    });
  }
}
