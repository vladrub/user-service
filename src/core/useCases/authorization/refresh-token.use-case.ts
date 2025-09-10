import { Injectable } from '@nestjs/common';

import UserRepository from 'src/core/repositories/user.repository';
import AuthService from 'src/core/services/auth.service';

import { UseCase } from '../use-case';

export interface RefreshTokenUseCaseRequest {
  phone: string;
  refreshToken: string;
}

export interface RefreshTokenUseCaseResponse {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class RefreshTokenUseCase
  implements UseCase<RefreshTokenUseCaseRequest, RefreshTokenUseCaseResponse>
{
  constructor(
    private readonly authService: AuthService,
    private readonly userRepository: UserRepository,
  ) {}

  async execute(
    request: RefreshTokenUseCaseRequest,
  ): Promise<RefreshTokenUseCaseResponse> {
    const user = await this.userRepository.findByPhone(request.phone);
    if (!user) {
      throw new Error('User not found');
    }

    if (!user.props.refreshToken) {
      throw new Error('Access Denied');
    }

    if (!(await user.isRefreshTokenCorrect(request.refreshToken))) {
      throw new Error('Access Denied');
    }

    const tokens = await this.authService.getTokens(user);
    user.props.refreshToken = tokens.refreshToken;
    user.hashRefreshToken();

    this.userRepository.save(user);

    return tokens;
  }
}
