import { Expose } from 'class-transformer';
import {
  IsDefined,
  IsIn,
  IsJWT,
  IsNumberString,
  IsOptional,
  IsString,
  IsUUID,
  Validate,
} from 'class-validator';

import { IpList } from '../validators/ipList.validator';

export class HeaderDTO {
  @IsNumberString()
  @IsOptional()
  @Expose({ name: 'x-api-version' }) // required as headers are case insensitive
  'X-Api-Version': number;

  @IsString()
  @IsDefined()
  @Expose({ name: 'x-app-version' })
  'X-App-Version': string;

  @IsString()
  @IsDefined()
  @Expose({ name: 'x-source' })
  'X-Source': string;

  @IsDefined()
  @IsIn(['web', 'web-mobile', 'ios', 'android', 'huawei'])
  @Expose({ name: 'x-user-platform' })
  'X-User-Platform': string;

  @IsUUID('4')
  @IsDefined()
  @Expose({ name: 'x-user-deviceid' })
  'X-User-DeviceId': string;

  @IsJWT()
  @IsOptional()
  @Expose({ name: 'x-auth-token' })
  'X-Auth-Token'?: string;

  @IsUUID('4')
  @IsDefined()
  @Expose({ name: 'x-trace-id' })
  'X-Trace-Id': string;

  @IsOptional()
  @IsIn(['ru', 'en'])
  @Expose({ name: 'x-locale' })
  'X-Locale'?: string;

  @IsOptional()
  @Expose({ name: 'accept-language' })
  'Accept-Language'?: string;

  @Validate(IpList)
  @IsDefined()
  @Expose({ name: 'x-forwarded-for' })
  'X-Forwarded-For': string;

  @IsDefined()
  @IsOptional()
  @IsIn(['application/json'])
  @Expose({ name: 'content-type' })
  'Content-type': string;
}
