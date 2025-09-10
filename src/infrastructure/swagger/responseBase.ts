import { ApiProperty } from '@nestjs/swagger';

export class UserData {
  @ApiProperty({
    example: 'Артем',
    description: 'Имя пользователя',
    nullable: false,
  })
  name: string;

  @ApiProperty({
    example: 'test@mail.ru',
    description: 'Email пользователя',
    nullable: false,
  })
  email: string;

  @ApiProperty({
    example: 'qwerty',
    description: 'Пароль пользователя',
    nullable: false,
  })
  password: string;
}

export class DebugData {
  @ApiProperty({ example: 'PrismaClientKnowError' })
  stack: string;

  @ApiProperty({ example: 'api/users' })
  url: string;
  body: JSON;
}

export class TimeData {
  @ApiProperty({ example: 1702383515110.4 })
  start: number;

  @ApiProperty({ example: 1702383515265.5 })
  finish: number;

  @ApiProperty({ example: 37.3330078125 })
  init_time: number;

  @ApiProperty({ example: 0 })
  controller_time: number;

  @ApiProperty({ example: 117.8 })
  run_time: number;

  @ApiProperty({ example: 155.13305664062 })
  total_time: number;
}

export class ErrorData {
  @ApiProperty({ example: 100001 })
  'code': number;

  @ApiProperty({ example: 'No user found with this data.' })
  'system_message': string;

  @ApiProperty({ example: 'e954dc14-229d-4f99-983c-f82105157d2c' })
  'id': string;

  @ApiProperty({ example: 'local_user_service_01' })
  'service_id': string;
}

export class Debug {
  @ApiProperty({ type: DebugData })
  debug: DebugData;

  @ApiProperty({ type: TimeData })
  time: TimeData;
}

export class UserSuccessResponse extends Debug {
  @ApiProperty({ type: UserData })
  data: UserData;

  @ApiProperty({ example: [] })
  errors: ErrorData[];
}

export class UserErrorResponse extends Debug {
  @ApiProperty({ example: {} })
  data: UserData;

  @ApiProperty({ type: [ErrorData] })
  errors: ErrorData[];
}
