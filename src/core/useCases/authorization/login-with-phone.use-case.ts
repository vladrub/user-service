import { Injectable } from '@nestjs/common';

import { UserNotFoundException } from 'src/core/exceptions';
import UserRepository from 'src/core/repositories/user.repository';
import AuthService from 'src/core/services/auth.service';

import { UseCase } from '../use-case';

export interface LoginWithPhoneUseCaseRequest {
  phone: string;
}

export interface LoginWithPhoneUseCaseResponse {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class LoginWithPhoneUseCase
  implements
    UseCase<LoginWithPhoneUseCaseRequest, LoginWithPhoneUseCaseResponse>
{
  constructor(
    private readonly authService: AuthService,
    private readonly userRepository: UserRepository,
  ) {}

  async execute(
    request: LoginWithPhoneUseCaseRequest,
  ): Promise<LoginWithPhoneUseCaseResponse> {
    const user = await this.userRepository.findByPhone(request.phone);
    if (!user) {
      throw new UserNotFoundException();
    }
    const tokens = await this.authService.getTokens(user);

    user.props.refreshToken = tokens.refreshToken;
    user.hashRefreshToken();

    this.userRepository.save(user);

    return tokens;
  }
}
