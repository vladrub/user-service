import { ApiProperty } from '@nestjs/swagger';
import { Validate } from 'class-validator';

import { Phone } from 'src/common/validators/phone.validator';

export class RequestConfirmCodeDto {
  @ApiProperty({
    example: '+77777777777',
    description: 'Номер телефона',
    nullable: false,
    required: true,
  })
  @Validate(Phone)
  phone: string;
}
