import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import AuthService from 'src/core/services/auth.service';
import {
  LoginWithPhoneUseCase,
  RefreshTokenUseCase,
  RegisterWithPhoneUseCase,
  SendSmsVerifyCodeUseCase,
  VerifyCodeUseCase,
} from 'src/core/useCases';
import { DatabaseModule } from 'src/infrastructure/database/database.module';
import { SmsModule } from 'src/infrastructure/sms/sms.module';

import { PhoneController } from './controllers/phone.controller';
import { TokenController } from './controllers/token.controller';
import { JwtAuthService } from './services/auth.service';
import { AccessTokenStrategy } from './strategies/accessToken.strategy';
import { RefreshTokenStrategy } from './strategies/refreshToken.strategy';

@Module({
  imports: [DatabaseModule, SmsModule, JwtModule.register({})],
  controllers: [PhoneController, TokenController],
  providers: [
    RegisterWithPhoneUseCase,
    LoginWithPhoneUseCase,
    RefreshTokenUseCase,
    SendSmsVerifyCodeUseCase,
    VerifyCodeUseCase,
    AccessTokenStrategy,
    RefreshTokenStrategy,
    {
      provide: AuthService,
      useClass: JwtAuthService,
    },
  ],
  exports: [
    JwtModule,
    {
      provide: AuthService,
      useClass: JwtAuthService,
    },
  ],
})
export class AuthModule {}
