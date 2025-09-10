import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { plainToClass } from 'class-transformer';
import { validateOrReject } from 'class-validator';

import { ValidationException } from 'src/infrastructure/exceptions/validation/validation.exception';

import { HeaderDTO } from '../dto/header.dto';
import { ValidationErrorMapper } from '../helpers/validationError.mapper';

@Injectable()
export class RequestHeaderGuard implements CanActivate {
  canActivate(context: ExecutionContext): Promise<boolean> {
    return this.validateHeaders(context);
  }

  private async validateHeaders(ctx: ExecutionContext): Promise<boolean> {
    const headers = ctx.switchToHttp().getRequest().headers;

    const dto = plainToClass(HeaderDTO, headers, {
      excludeExtraneousValues: true,
    });

    await validateOrReject(dto).catch((err) => {
      const errors = ValidationErrorMapper(err);

      throw new ValidationException(errors);
    });

    return true;
  }
}
