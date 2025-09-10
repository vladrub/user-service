import { DateTime } from 'luxon';

import { VerifyCode } from 'src/core/entities/verifyCode.entity';

export default abstract class VerifyCodeRepository {
  abstract create(verifyCode: VerifyCode): Promise<void>;
  abstract save(verifyCode: VerifyCode): Promise<void>;
  abstract getByPhone(phone: string): Promise<VerifyCode[]>;
  abstract getLastByPhone(phone: string): Promise<VerifyCode | null>;
  abstract getByPhoneWithInterval(
    phone: string,
    from: DateTime,
    to: DateTime,
  ): Promise<VerifyCode[]>;
}
