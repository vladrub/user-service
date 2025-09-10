import { UUID } from 'crypto';

import * as argon2 from 'argon2';

import { Replace } from 'src/utils/replace';

export enum Gender {
  MALE,
  FEMALE,
}

export interface UserProps {
  id: number | null;
  // uuid: UUID;
  // email: string;
  phone: string;
  refreshToken: string | null;
  // firstName: string;
  // secondName: string;
  // lastName: string;
  // birthday: string;
  // gender: Gender;
}

export class User {
  private _props: UserProps;

  constructor(
    props: Replace<
      UserProps,
      {
        id?: number;
        refreshToken?: string;
      }
    >,
  ) {
    this.props = {
      ...props,
      id: props.id != null ? props.id : null,
      refreshToken: props.refreshToken || null,
    };
  }

  async hashRefreshToken() {
    if (this.props.refreshToken)
      this.props.refreshToken = await argon2.hash(this.props.refreshToken);
  }

  async isRefreshTokenCorrect(refreshToken: string) {
    if (!this.props.refreshToken) return false;

    const refreshTokenMatches = await argon2.verify(
      this.props.refreshToken,
      refreshToken,
    );

    return refreshTokenMatches;
  }

  public get props(): UserProps {
    return this._props;
  }

  public set props(values: UserProps) {
    this._props = values;
  }
}
