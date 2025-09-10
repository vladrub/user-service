import { Injectable } from '@nestjs/common';

import { User } from 'src/core/entities/user.entity';
import UserRepository from 'src/core/repositories/user.repository';

import { InMemoryUserMapper } from '../mappers/user.mapper';

export interface InMemoryUserEntity {
  id: number | null;
  phone: string;
  refreshToken: string | null;
}

@Injectable()
export class InMemoryUserRepository implements UserRepository {
  private allUsers: InMemoryUserEntity[] = [];

  create(user: User): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        user.props.id = this.allUsers.length;
        this.allUsers.push({
          ...InMemoryUserMapper.toEntity(user),
        });
        resolve();
      }, 300);
    });
  }
  save(user: User): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = this.allUsers.findIndex((u) => u.id === user.props.id);

        this.allUsers[index] = InMemoryUserMapper.toEntity(user);

        resolve();
      }, 300);
    });
  }
  findByPhone(phone: string): Promise<User | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = this.allUsers.find(function (user) {
          return user.phone === phone;
        });

        if (!user) {
          return resolve(null);
        }

        resolve(InMemoryUserMapper.toDomain(user));
      }, 300);
    });
  }
  findByEmail(email: string): Promise<User | null> {
    throw new Error('Method not implemented.');
  }
  findById(id: number): Promise<User | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = this.allUsers.find(function (user) {
          return user.id === id;
        });

        if (!user) {
          return resolve(null);
        }

        resolve(InMemoryUserMapper.toDomain(user));
      }, 300);
    });
  }
}
