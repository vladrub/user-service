import { Injectable } from '@nestjs/common';

import LoggerService from 'src/core/services/logger.service';
import SmsService from 'src/core/services/sms.service';

@Injectable()
export class InMemorySmsService implements SmsService {
  constructor(private loggerService: LoggerService) {}
  async send(phone: string, message: string): Promise<boolean> {
    this.loggerService.info(
      `Sms with ${message} sended to ${phone}.`,
      this.constructor.name,
    );

    return Promise.resolve(true);
  }
}
