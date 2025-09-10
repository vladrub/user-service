import { ApiProperty } from '@nestjs/swagger';

export class ErrorData {
  @ApiProperty({ example: 100001 })
  code: number;

  @ApiProperty({ example: 'No user found with this data.' })
  system_message: string;

  @ApiProperty({ example: 'e954dc14-229d-4f99-983c-f82105157d2c' })
  id: string;

  @ApiProperty({ example: 'local_user_service_01' })
  service_id: string;
}

export class BaseApiResponse<TData> {
  @ApiProperty()
  total: number;

  @ApiProperty()
  limit: number;

  @ApiProperty()
  offset: number;

  data: any;
  errors?: TData[];
}
