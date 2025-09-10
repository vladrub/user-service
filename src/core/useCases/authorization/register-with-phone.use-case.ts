import { Injectable } from '@nestjs/common';

import { User } from 'src/core/entities/user.entity';
import { UserAlreadyRegisteredException } from 'src/core/exceptions';
import UserRepository from 'src/core/repositories/user.repository';

import { UseCase } from '../use-case';

export interface RegisterWithPhoneUseCaseRequest {
  phone: string;
}

@Injectable()
export class RegisterWithPhoneUseCase
  implements UseCase<RegisterWithPhoneUseCaseRequest, void>
{
  constructor(private readonly userRepository: UserRepository) {}

  async execute(request: RegisterWithPhoneUseCaseRequest): Promise<void> {
    const user = await this.userRepository.findByPhone(request.phone);

    if (user) {
      throw new UserAlreadyRegisteredException();
    }

    const newUser = new User({
      phone: request.phone,
    });
    await this.userRepository.create(newUser);
  }
}
