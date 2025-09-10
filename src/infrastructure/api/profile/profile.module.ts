import { Module } from '@nestjs/common';

import { VerifyCodeUseCase } from 'src/core/useCases';
import { DatabaseModule } from 'src/infrastructure/database/database.module';

import { ProfileController } from './controllers/profile.controller';

@Module({
  imports: [DatabaseModule],
  controllers: [ProfileController],
  providers: [VerifyCodeUseCase],
  exports: [],
})
export class ProfileModule {}
