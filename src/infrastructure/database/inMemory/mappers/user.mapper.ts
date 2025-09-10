import { User } from 'src/core/entities/user.entity';

import { InMemoryUserEntity } from '../repositories/user.repository.impl';

export class InMemoryUserMapper {
  public static toDomain(entity: InMemoryUserEntity): User {
    return new User({
      id: entity.id!,
      phone: entity.phone,
      refreshToken: entity.refreshToken!,
    });
  }

  public static toEntity(domainEntity: User): InMemoryUserEntity {
    return {
      id: domainEntity.props.id,
      phone: domainEntity.props.phone,
      refreshToken: domainEntity.props.refreshToken,
    };
  }
}
