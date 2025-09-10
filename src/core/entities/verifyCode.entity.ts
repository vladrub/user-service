import { DateTime } from 'luxon';

import { Replace } from 'src/utils/replace';

import { PhoneIsIncorrectException } from '../exceptions/auth/phoneIsIncorrect.exception';

export interface VerifyCodeProps {
  id: number | null;
  phone: string;
  code: string;
  checkAttempts: number;
  used: boolean;
  sendedAt: DateTime | null;
}

export class VerifyCode {
  private _props: VerifyCodeProps;

  constructor(
    props: Replace<
      VerifyCodeProps,
      {
        id?: number;
        code?: string;
        checkAttempts?: number;
        used?: boolean;
        sendedAt?: DateTime | null;
      }
    >,
  ) {
    if (!this.validatePhone(props.phone)) {
      throw new PhoneIsIncorrectException();
    }

    this.props = {
      ...props,
      id: props.id != null ? props.id : null,
      sendedAt: props.sendedAt || null,
      code: props.code || this.generateVerifyCode(),
      used: props.used || false,
      checkAttempts: props.checkAttempts || 0,
    };
  }

  private validatePhone(phone: string) {
    const re = /\+7\d{10}$/;
    return re.test(phone);
  }

  private generateVerifyCode(): string {
    const randomNum = Math.random() * 9000;
    return Math.floor(1000 + randomNum) + '';
  }

  public get props(): VerifyCodeProps {
    return this._props;
  }

  public set props(value: VerifyCodeProps) {
    this._props = value;
  }
}
