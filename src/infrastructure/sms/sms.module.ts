import { Module } from '@nestjs/common';

import SmsService from 'src/core/services/sms.service';

import { InMemorySmsService } from './inMemory/services/sms.service.impl';

@Module({
  providers: [
    {
      provide: SmsService,
      useClass: InMemorySmsService,
    },
  ],
  imports: [],
  exports: [
    {
      provide: SmsService,
      useClass: InMemorySmsService,
    },
  ],
})
export class SmsModule {}
