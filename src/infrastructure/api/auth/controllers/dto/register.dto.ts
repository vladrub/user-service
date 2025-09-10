import { ApiProperty } from '@nestjs/swagger';
import { IsString, Validate } from 'class-validator';

import { Phone } from 'src/common/validators/phone.validator';

export class RegisterDto {
  @Validate(Phone)
  @ApiProperty({
    example: '+77777777777',
    description: 'Номер телефона',
    nullable: false,
    required: true,
  })
  phone: string;

  @IsString()
  @ApiProperty({
    example: '1111',
    description: 'Проверочный код',
    nullable: false,
    required: true,
  })
  code: string;
}
