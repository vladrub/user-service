import { DateTime } from 'luxon';
import * as winston from 'winston';

import 'winston-daily-rotate-file';
import { colorize, decolorize } from './colorize';
import { ErrorCode } from '../exceptions/custom.exception';

export enum ErrorLevel {
  DEBUG = 100, // отладочная информация. Не используется в продакшне, либо включается вручную изменением непосредственно в поде
  INFO = 200, // информация, которую следует явно залогировать, например исходящий запрос во внешнюю систему.
  WARNING = 300, // предупреждающая информация, работа бизнес-логики не нарушена, но требует обратить на себя внимание.
  ERROR = 400, // ошибка, которую следует явно залогировать.
  CRITICAL = 500, // ошибка, неожиданное поведение, которое не обрабатывается явно
  ALERT = 550, // ошибка, о которой следует немедленно уведомить.
  EMERGENCY = 600, // аварийная ситуация
}

export interface LogMessage {
  timestamp: string;
  level: string;
  message: string;
  channel: string;
  context: LogMessageContext;
  extra: any;
}

export interface LogMessageContext {
  url?: string;
  method?: string;
  body?: any;
  took?: number;
  context?: string;
  exception?: {
    code: ErrorCode;
    stack?: string[];
  };
}

const transports = [
  new winston.transports.Console({
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.timestamp(),
      winston.format.simple(),
      winston.format.printf((logMessage: LogMessage) => {
        const humanDate = DateTime.fromISO(logMessage.timestamp)
          .setZone('Europe/Moscow')
          .toFormat("dd.MM.y',' HH:mm:ss");

        const stack = logMessage.context.exception
          ? '\n' + logMessage.context.exception.stack?.join('\n    ')
          : '';

        const className = colorize(
          'yellow',
          `[${
            logMessage.context.context || logMessage.context.url || 'NestJS'
          }]`,
        );

        return `${logMessage.level} - ${humanDate} ${className}: ${logMessage.message}${stack}`;
      }),
    ),
  }),

  new winston.transports.DailyRotateFile({
    filename: 'logs/application-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    maxSize: '20m',
    maxFiles: '14d',
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.printf((logMessage: LogMessage) => {
        const errorLevelName = decolorize(logMessage.level).toUpperCase();
        const errorLevel = ErrorLevel[errorLevelName];

        return `${JSON.stringify({
          message: logMessage.message.trim(),
          context: logMessage.context,
          level: errorLevel,
          level_name: errorLevelName,
          channel: logMessage.channel,
          datetime: DateTime.fromISO(logMessage.timestamp)
            .setZone('Europe/Moscow')
            .toISO(),
          extra: logMessage.extra,
        })}`;
      }),
    ),
  }),
];

export const logger = winston.createLogger({
  levels: winston.config.syslog.levels,
  level: 'debug',
  format: winston.format.json(),
  transports,
});
