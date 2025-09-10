import { VerifyCode } from 'src/core/entities/verifyCode.entity';

import { InMemoryVerifyCodeEntity } from '../repositories/verifyCode.repository.impl';

export class InMemoryVerifyCodeMapper {
  public static toDomain(entity: InMemoryVerifyCodeEntity): VerifyCode {
    return new VerifyCode({
      id: entity.id!,
      phone: entity.phone,
      code: entity.code,
      checkAttempts: entity.checkAttempts,
      used: entity.used,
      sendedAt: entity.sendedAt,
    });
  }

  public static toEntity(domainEntity: VerifyCode): InMemoryVerifyCodeEntity {
    return {
      id: domainEntity.props.id,
      phone: domainEntity.props.phone,
      code: domainEntity.props.code,
      checkAttempts: domainEntity.props.checkAttempts,
      used: domainEntity.props.used,
      sendedAt: domainEntity.props.sendedAt,
    };
  }
}
