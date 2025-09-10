import { Injectable } from '@nestjs/common';
import { DateTime } from 'luxon';

import { VerifyCode } from 'src/core/entities/verifyCode.entity';
import {
  TimeToSendVerifyCodeAgainDidNotComeException,
  VerifyCodeSendingLimitExceededException,
} from 'src/core/exceptions';
import VerifyCodeRepository from 'src/core/repositories/verifyCode.repository';
import SmsService from 'src/core/services/sms.service';

import { UseCase } from '../use-case';

export interface SendSmsVerifyCodeUseCaseRequest {
  phone: string;
}

export interface SendSmsVerifyCodeUseCaseResponse {
  code: string;
}

@Injectable()
export class SendSmsVerifyCodeUseCase
  implements
    UseCase<SendSmsVerifyCodeUseCaseRequest, SendSmsVerifyCodeUseCaseResponse>
{
  readonly MAX_SMS_PER_DAY = 5;

  constructor(
    private readonly smsService: SmsService,
    private readonly verifyCodeRepository: VerifyCodeRepository,
  ) {}

  async execute(
    request: SendSmsVerifyCodeUseCaseRequest,
  ): Promise<SendSmsVerifyCodeUseCaseResponse> {
    if (await this.isVerifyCodeSendingLimitExceeded(request.phone)) {
      throw new VerifyCodeSendingLimitExceededException();
    }

    if (await this.isTimeToSendCodeAgainDidNotCome(request.phone)) {
      throw new TimeToSendVerifyCodeAgainDidNotComeException();
    }

    const newVerifyCode = await this.sendNewVerifyCode(request.phone);

    return {
      code: newVerifyCode.props.code,
    };
  }

  private async isTimeToSendCodeAgainDidNotCome(
    phone: string,
  ): Promise<boolean> {
    const from = DateTime.now().minus({ minutes: 1 });
    const to = DateTime.now();

    const allVerifyCodes =
      await this.verifyCodeRepository.getByPhoneWithInterval(phone, from, to);

    if (allVerifyCodes.length > 0) {
      return true;
    }

    return false;
  }

  private async isVerifyCodeSendingLimitExceeded(
    phone: string,
  ): Promise<boolean> {
    const todayStart = DateTime.now().startOf('day');
    const todayEnd = DateTime.now().endOf('day');

    const allVerifyCodes =
      await this.verifyCodeRepository.getByPhoneWithInterval(
        phone,
        todayStart,
        todayEnd,
      );

    if (allVerifyCodes.length >= this.MAX_SMS_PER_DAY) {
      return true;
    }

    return false;
  }

  private async sendNewVerifyCode(phone: string): Promise<VerifyCode> {
    const verifyCode = new VerifyCode({
      phone,
    });

    await this.smsService.send(verifyCode.props.phone, verifyCode.props.code);

    verifyCode.props.sendedAt = DateTime.now();

    await this.verifyCodeRepository.create(verifyCode);

    return verifyCode;
  }
}
