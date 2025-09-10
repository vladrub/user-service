import { User } from '../entities/user.entity';

export default abstract class AuthService {
  abstract getTokens(
    user: User,
  ): Promise<{ accessToken: string; refreshToken: string }>;
}
