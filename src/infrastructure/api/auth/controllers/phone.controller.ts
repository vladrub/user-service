import { Body, Controller, HttpStatus, Post } from '@nestjs/common';
import {
  ApiBody,
  ApiExtraModels,
  ApiForbiddenResponse,
  ApiResponse,
  getSchemaPath,
} from '@nestjs/swagger';

import {
  BaseApiResponse,
  ErrorData,
} from 'src/common/responses/baseApi.response';
import {
  LoginWithPhoneUseCase,
  RegisterWithPhoneUseCase,
  SendSmsVerifyCodeUseCase,
  VerifyCodeUseCase,
} from 'src/core/useCases';
import {
  UserErrorResponse,
  UserSuccessResponse,
} from 'src/infrastructure/swagger/responseBase';

import { LoginDto, RegisterDto, RequestConfirmCodeDto } from './dto/index.dto';

@Controller('auth/phone')
@ApiExtraModels(BaseApiResponse)
@ApiExtraModels(ErrorData)
export class PhoneController {
  constructor(
    private readonly registerWithPhoneUseCase: RegisterWithPhoneUseCase,
    private readonly loginWithPhoneUseCase: LoginWithPhoneUseCase,
    private readonly sendSmsVerifyCodeUseCase: SendSmsVerifyCodeUseCase,
    private readonly verifyCodeUseCase: VerifyCodeUseCase,
  ) {}

  @Post('requestConfirmCode')
  @ApiBody({
    type: RequestConfirmCodeDto,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Success',
    schema: {
      allOf: [
        { $ref: getSchemaPath(BaseApiResponse) },
        {
          properties: {
            results: {
              type: 'array',
              items: { $ref: getSchemaPath(ErrorData) },
            },
          },
        },
      ],
    },
  })
  // @ApiResponse({
  //   status: HttpStatus.OK,
  //   description: 'Success',
  //   type: UserSuccessResponse,
  // })
  // @ApiResponse({
  //   status: HttpStatus.BAD_REQUEST,
  //   description: 'Bad Request. Error codes: 100001, 100002, 100003',
  //   type: UserErrorResponse,
  // })
  async requestConfirmCode(
    @Body() requestConfirmCodeDto: RequestConfirmCodeDto,
  ) {
    const { code } = await this.sendSmsVerifyCodeUseCase.execute({
      phone: requestConfirmCodeDto.phone,
    });
    return {
      code: code,
    };
  }

  @Post('register')
  @ApiBody({
    type: RegisterDto,
  })
  async register(@Body() registerDto: RegisterDto) {
    await this.verifyCodeUseCase.execute({
      phone: registerDto.phone,
      code: registerDto.code,
    });

    await this.registerWithPhoneUseCase.execute({
      phone: registerDto.phone,
    });

    const tokens = await this.loginWithPhoneUseCase.execute({
      phone: registerDto.phone,
    });

    return tokens;
  }

  @Post('login')
  @ApiBody({
    type: LoginDto,
  })
  async login(@Body() loginDto: LoginDto) {
    await this.verifyCodeUseCase.execute({
      phone: loginDto.phone,
      code: loginDto.code,
    });

    const tokens = await this.loginWithPhoneUseCase.execute({
      phone: loginDto.phone,
    });

    return tokens;
  }
}
