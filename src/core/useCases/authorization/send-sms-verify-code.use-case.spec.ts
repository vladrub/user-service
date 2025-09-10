import { Test } from '@nestjs/testing';
import { DateTime } from 'luxon';

import { VerifyCode } from 'src/core/entities/verifyCode.entity';
import {
  PhoneIsIncorrectException,
  TimeToSendVerifyCodeAgainDidNotComeException,
  VerifyCodeSendingLimitExceededException,
} from 'src/core/exceptions';
import VerifyCodeRepository from 'src/core/repositories/verifyCode.repository';
import { DatabaseModule } from 'src/infrastructure/database/database.module';
import { LoggerModule } from 'src/infrastructure/logger/logger.module';
import { SmsModule } from 'src/infrastructure/sms/sms.module';

import { SendSmsVerifyCodeUseCase } from './send-sms-verify-code.use-case';

describe('SendSmsVerifyCodeUseCase', () => {
  let verifyCodeRepository: VerifyCodeRepository;
  let sendSmsVerifyCodeUseCase: SendSmsVerifyCodeUseCase;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [LoggerModule, DatabaseModule, SmsModule],
      providers: [SendSmsVerifyCodeUseCase],
    }).compile();

    verifyCodeRepository = await moduleRef.resolve(VerifyCodeRepository);
    sendSmsVerifyCodeUseCase = await moduleRef.resolve(
      SendSmsVerifyCodeUseCase,
    );
  });

  it('Проверка на корректный номер телефона', async () => {
    const incorrectPhoneNumbers = [
      '+790899999911',
      '89089999999',
      '79089999991',
      '123123',
    ];

    expect.assertions(4);

    for (const incorrectPhoneNumber of incorrectPhoneNumbers) {
      try {
        await sendSmsVerifyCodeUseCase.execute({
          phone: incorrectPhoneNumber,
        });
      } catch (error) {
        expect(error).toBeInstanceOf(PhoneIsIncorrectException);
      }
    }
  });

  it('Проверка ограничения на отправку не более 5 смс в сутки', async () => {
    const phone = '+79089999991';

    for (let i = 0; i < 5; i++) {
      const verifyCode = new VerifyCode({
        phone,
        sendedAt: DateTime.now(),
      });

      await verifyCodeRepository.create(verifyCode);
    }

    expect.assertions(1);

    try {
      await sendSmsVerifyCodeUseCase.execute({
        phone,
      });
    } catch (error) {
      expect(error).toBeInstanceOf(VerifyCodeSendingLimitExceededException);
    }
  });

  it('Проверка ограничения на отправку не более 1 смс в минуту', async () => {
    const phone = '+79089999992';

    const verifyCode = new VerifyCode({
      phone,
      sendedAt: DateTime.now(),
    });

    await verifyCodeRepository.create(verifyCode);

    expect.assertions(1);

    try {
      await sendSmsVerifyCodeUseCase.execute({
        phone,
      });
    } catch (error) {
      expect(error).toBeInstanceOf(
        TimeToSendVerifyCodeAgainDidNotComeException,
      );
    }
  });

  it('Проверка на успешную отправку проверочного кода', async () => {
    const phone = '+79089999993';

    const result = await sendSmsVerifyCodeUseCase.execute({
      phone,
    });

    expect(result.code).toHaveLength(4);
  });

  it('Проверка доменной сущности после отправки кода', async () => {
    const phone = '+79089999994';

    const result = await sendSmsVerifyCodeUseCase.execute({
      phone,
    });

    const verifyCode = await verifyCodeRepository.getLastByPhone(phone);

    expect(verifyCode).not.toBeNull();
    expect(verifyCode?.props.id).toEqual(expect.any(Number));
    expect(verifyCode?.props.code).toEqual(result.code);
    expect(verifyCode?.props.phone).toEqual(phone);
    expect(verifyCode?.props.checkAttempts).toEqual(expect.any(Number));
    expect(verifyCode?.props.sendedAt).toBeInstanceOf(DateTime);
  });
});
