import { Injectable } from '@nestjs/common';
import { DateTime } from 'luxon';

import { VerifyCode } from 'src/core/entities/verifyCode.entity';
import VerifyCodeRepository from 'src/core/repositories/verifyCode.repository';

import { InMemoryVerifyCodeMapper } from '../mappers/verifyCode.mapper';

export interface InMemoryVerifyCodeEntity {
  id: number | null;
  phone: string;
  code: string;
  checkAttempts: number;
  used: boolean;
  sendedAt?: DateTime | null;
}

@Injectable()
export class InMemoryVerifyCodeRepository implements VerifyCodeRepository {
  private allVerifyCodes: InMemoryVerifyCodeEntity[] = [];

  create(verifyCode: VerifyCode): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        verifyCode.props.id = this.allVerifyCodes.length;
        this.allVerifyCodes.push({
          ...InMemoryVerifyCodeMapper.toEntity(verifyCode),
        });
        resolve();
      }, 300);
    });
  }

  save(verifyCode: VerifyCode): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = this.allVerifyCodes.findIndex(
          (v) => v.id === verifyCode.props.id,
        );

        this.allVerifyCodes[index] =
          InMemoryVerifyCodeMapper.toEntity(verifyCode);

        resolve();
      }, 300);
    });
  }

  getByPhone(phone: string): Promise<VerifyCode[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filteredVerifyCode = this.allVerifyCodes.filter(
          function (verifyCode) {
            return verifyCode.phone === phone;
          },
        );

        resolve(
          filteredVerifyCode.map((verifyCode) =>
            InMemoryVerifyCodeMapper.toDomain(verifyCode),
          ),
        );
      }, 300);
    });
  }

  getLastByPhone(phone: string): Promise<VerifyCode | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filteredVerifyCode = this.allVerifyCodes.filter(
          function (verifyCode) {
            return verifyCode.phone === phone;
          },
        );

        if (filteredVerifyCode.length == 0) {
          resolve(null);
          return;
        }

        resolve(
          InMemoryVerifyCodeMapper.toDomain(
            filteredVerifyCode[filteredVerifyCode.length - 1],
          ),
        );
      }, 300);
    });
  }

  async getByPhoneWithInterval(
    phone: string,
    from: DateTime,
    to: DateTime,
  ): Promise<VerifyCode[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filteredVerifyCode = this.allVerifyCodes.filter(
          function (verifyCode) {
            if (!verifyCode.sendedAt) return;
            const isAfter = verifyCode.sendedAt > to;
            const isBefore = verifyCode.sendedAt < from;
            const inInterval = !isAfter && !isBefore;
            return verifyCode.phone === phone && inInterval;
          },
        );

        resolve(
          filteredVerifyCode.map((verifyCode) =>
            InMemoryVerifyCodeMapper.toDomain(verifyCode),
          ),
        );
      }, 300);
    });
  }
}
