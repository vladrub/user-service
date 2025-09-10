import { Injectable } from '@nestjs/common';
import { DateTime } from 'luxon';

import { VerifyCode } from 'src/core/entities/verifyCode.entity';
import {
  TimeToCheckVerifyCodeExceededException,
  VerifyCodeAlreadyUsedException,
  VerifyCodeCheckLimitExceededException,
  VerifyCodeIsIncorrectException,
} from 'src/core/exceptions';
import VerifyCodeRepository from 'src/core/repositories/verifyCode.repository';

import { UseCase } from '../use-case';

export interface VerifyCodeUseCaseRequest {
  phone: string;
  code: string;
}

export interface VerifyCodeUseCaseResponse {
  verified: boolean;
}

@Injectable()
export class VerifyCodeUseCase
  implements UseCase<VerifyCodeUseCaseRequest, VerifyCodeUseCaseResponse>
{
  readonly MINUTES_TO_CHECK_CODE = 5;
  readonly MAX_ATTEMPTS_TO_CHECK_CODE = 5;

  constructor(private readonly verifyCodeRepository: VerifyCodeRepository) {}

  async execute(
    request: VerifyCodeUseCaseRequest,
  ): Promise<VerifyCodeUseCaseResponse> {
    const verifyCode = await this.verifyCodeRepository.getLastByPhone(
      request.phone,
    );

    if (!verifyCode) {
      throw new VerifyCodeIsIncorrectException();
    }

    if (verifyCode.props.used) {
      throw new VerifyCodeAlreadyUsedException();
    }

    if (this.isTimeToCheckVerifyCodeExceeded(verifyCode)) {
      throw new TimeToCheckVerifyCodeExceededException();
    }

    if (this.isVerifyCodeCheckLimitExceeded(verifyCode)) {
      throw new VerifyCodeCheckLimitExceededException();
    }

    if (!this.isVerifyCodeCorrect(verifyCode, request.code)) {
      verifyCode.props.checkAttempts++;
      this.verifyCodeRepository.save(verifyCode);
      throw new VerifyCodeIsIncorrectException();
    }

    verifyCode.props.used = true;
    this.verifyCodeRepository.save(verifyCode);

    return {
      verified: true,
    };
  }

  private isTimeToCheckVerifyCodeExceeded(verifyCode: VerifyCode): boolean {
    if (!verifyCode.props.sendedAt) return true;

    if (
      DateTime.now().diff(verifyCode.props.sendedAt, ['minutes']).minutes >
      this.MINUTES_TO_CHECK_CODE
    ) {
      return true;
    }

    return false;
  }

  private isVerifyCodeCheckLimitExceeded(verifyCode: VerifyCode): boolean {
    if (verifyCode.props.checkAttempts >= this.MAX_ATTEMPTS_TO_CHECK_CODE) {
      return true;
    }

    return false;
  }

  private isVerifyCodeCorrect(verifyCode: VerifyCode, code: string): boolean {
    if (verifyCode.props.code === code) {
      return true;
    }

    return false;
  }
}
