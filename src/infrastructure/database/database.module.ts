import { Module } from '@nestjs/common';

import UserRepository from 'src/core/repositories/user.repository';
import VerifyCodeRepository from 'src/core/repositories/verifyCode.repository';
import { PrismaService } from 'src/infrastructure/database/prisma/prisma.service';

import { InMemoryUserRepository } from './inMemory/repositories/user.repository.impl';
import { InMemoryVerifyCodeRepository } from './inMemory/repositories/verifyCode.repository.impl';

@Module({
  providers: [
    // PrismaService,
    {
      provide: VerifyCodeRepository,
      useClass: InMemoryVerifyCodeRepository,
    },
    {
      provide: UserRepository,
      useClass: InMemoryUserRepository,
    },
  ],
  imports: [],
  exports: [
    {
      provide: VerifyCodeRepository,
      useClass: InMemoryVerifyCodeRepository,
    },
    {
      provide: UserRepository,
      useClass: InMemoryUserRepository,
    },
  ],
})
export class DatabaseModule {}
