import { Controller, Get, UseGuards } from '@nestjs/common';

import { AccessTokenGuard } from '../../auth/guards/accessToken.guard';

@Controller('profile')
export class ProfileController {
  constructor() {}

  @Get()
  @UseGuards(AccessTokenGuard)
  async profile() {
    return { authorized: true };
  }
}
