import { Test } from '@nestjs/testing';
import { DateTime } from 'luxon';

import { VerifyCode } from 'src/core/entities/verifyCode.entity';
import {
  TimeToCheckVerifyCodeExceededException,
  VerifyCodeCheckLimitExceededException,
  VerifyCodeIsIncorrectException,
} from 'src/core/exceptions';
import VerifyCodeRepository from 'src/core/repositories/verifyCode.repository';
import { DatabaseModule } from 'src/infrastructure/database/database.module';
import { LoggerModule } from 'src/infrastructure/logger/logger.module';
import { SmsModule } from 'src/infrastructure/sms/sms.module';

import { VerifyCodeUseCase } from './verify-code.use-case';

describe('VerifyCodeUseCase', () => {
  let verifyCodeRepository: VerifyCodeRepository;
  let verifyCodeUseCase: VerifyCodeUseCase;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [LoggerModule, DatabaseModule, SmsModule],
      providers: [VerifyCodeUseCase],
    }).compile();

    verifyCodeRepository = await moduleRef.resolve(VerifyCodeRepository);
    verifyCodeUseCase = await moduleRef.resolve(VerifyCodeUseCase);
  });

  it('Проверка проверочного кода без его отправки через смс', async () => {
    expect.assertions(1);
    const phone = '+79089999995';

    try {
      await verifyCodeUseCase.execute({
        phone: phone,
        code: '1234',
      });
    } catch (error) {
      expect(error).toBeInstanceOf(VerifyCodeIsIncorrectException);
    }
  });

  it('Проверка ограничения на проверку не более 5 минут', async () => {
    expect.assertions(1);
    const phone = '+79089999996';

    const verifyCode = new VerifyCode({
      phone,
      code: '1234',
      sendedAt: DateTime.now().minus({ minutes: 5 }),
    });

    await verifyCodeRepository.create(verifyCode);

    try {
      await verifyCodeUseCase.execute({
        phone: phone,
        code: '1234',
      });
    } catch (error) {
      expect(error).toBeInstanceOf(TimeToCheckVerifyCodeExceededException);
    }
  });

  it('Проверка на ввод проверочного кода более 5 раз', async () => {
    expect.assertions(6);
    const phone = '+79089999997';

    const verifyCode = new VerifyCode({
      phone,
      code: '1234',
      sendedAt: DateTime.now(),
    });

    await verifyCodeRepository.create(verifyCode);

    for (let i = 0; i < 5; i++) {
      try {
        await verifyCodeUseCase.execute({
          phone: phone,
          code: '1111',
        });
      } catch (error) {
        expect(error).toBeInstanceOf(VerifyCodeIsIncorrectException);
      }
    }

    try {
      await verifyCodeUseCase.execute({
        phone: phone,
        code: '1111',
      });
    } catch (error) {
      expect(error).toBeInstanceOf(VerifyCodeCheckLimitExceededException);
    }
  });

  it('Проверка увеличения счетчика количества попыток ввода кода', async () => {
    const phone = '+79089999998';

    const verifyCode = new VerifyCode({
      phone,
      code: '1234',
      sendedAt: DateTime.now(),
    });

    await verifyCodeRepository.create(verifyCode);

    for (let i = 0; i < 5; i++) {
      try {
        await verifyCodeUseCase.execute({
          phone: phone,
          code: '1111',
        });
      } catch (error) {
        expect(error).toBeInstanceOf(VerifyCodeIsIncorrectException);
      }
    }

    const lastVerifyCode = await verifyCodeRepository.getLastByPhone(phone);

    expect(lastVerifyCode).not.toBeNull();
    expect(lastVerifyCode?.props.checkAttempts).toEqual(5);
  });

  it('Проверка на верный код подтверждения', async () => {
    const phone = '+79089999999';

    const verifyCode = new VerifyCode({
      phone,
      code: '1234',
      sendedAt: DateTime.now(),
    });

    await verifyCodeRepository.create(verifyCode);

    const result = await verifyCodeUseCase.execute({
      phone: phone,
      code: '1234',
    });

    expect(result.verified).toBe(true);
  });
});
