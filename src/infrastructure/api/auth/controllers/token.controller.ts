import {
  Controller,
  ForbiddenException,
  Get,
  HttpException,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';

import { CoreException } from 'src/core/exceptions/core.exception';
import { RefreshTokenUseCase } from 'src/core/useCases/authorization/refresh-token.use-case';

import { RefreshTokenGuard } from '../guards/refreshToken.guard';

@Controller('auth/token')
export class TokenController {
  constructor(private readonly refreshTokenUseCase: RefreshTokenUseCase) {}

  @UseGuards(RefreshTokenGuard)
  @Get('refreshTokens')
  async refreshTokens(@Req() req: Request) {
    try {
      if (!(req.user instanceof Object)) {
        throw new ForbiddenException();
      }

      const payload = req.user as {
        phone: string;
        refreshToken: string;
      };

      const phone = payload['phone'];
      const refreshToken = payload['refreshToken'];

      if (!phone || !refreshToken) {
        throw new ForbiddenException();
      }

      const tokens = await this.refreshTokenUseCase.execute({
        phone,
        refreshToken,
      });

      return tokens;
    } catch (error) {
      if (error instanceof CoreException) {
        throw new HttpException(error.message, 500);
      } else {
        throw new HttpException(error.message, 500);
      }
    }
  }
}
