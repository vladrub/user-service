import { Injectable } from '@nestjs/common';

import { ErrorLevel, LogMessageContext, logger } from './winston.config';
import { CustomException } from '../exceptions/custom.exception';

@Injectable()
export class LoggerErrorService {
  logCustomException(exception: CustomException) {
    exception.getResponse().forEach((error) => {
      const message = error.system_message;
      const channel = process.env.SERVICE_ID || '';
      const context: LogMessageContext = {
        exception: {
          code: error.code,
          stack: exception.getStack(),
        },
      };
      const extra = null;

      switch (exception.errorLevel) {
        case ErrorLevel.ALERT: {
          this.alert(message, channel, context, extra);
          break;
        }
        case ErrorLevel.CRITICAL: {
          this.crit(message, channel, context, extra);
          break;
        }
        case ErrorLevel.EMERGENCY: {
          this.emerg(message, channel, context, extra);
          break;
        }
        case ErrorLevel.ERROR: {
          this.error(message, channel, context, extra);
          break;
        }
      }
    });
  }

  error(
    message: string,
    channel: string,
    context: LogMessageContext,
    extra: any,
  ) {
    this.log('error', message, channel, context, extra);
  }

  emerg(
    message: string,
    channel: string,
    context: LogMessageContext,
    extra: any,
  ) {
    this.log('emerg', message, channel, context, extra);
  }

  alert(
    message: string,
    channel: string,
    context: LogMessageContext,
    extra: any,
  ) {
    this.log('alert', message, channel, context, extra);
  }

  crit(
    message: string,
    channel: string,
    context: LogMessageContext,
    extra: any,
  ) {
    this.log('crit', message, channel, context, extra);
  }

  warn(
    message: string,
    channel: string,
    context: LogMessageContext,
    extra: any,
  ) {
    this.log('warn', message, channel, context, extra);
  }

  private log(
    level: string,
    message: string,
    channel: string,
    context: LogMessageContext,
    extra: any,
  ) {
    logger.log(level, message, {
      channel,
      context,
      extra,
    });
  }
}
