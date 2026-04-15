import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags, ApiResponse } from '@nestjs/swagger';
import { SignUpDto } from './dto/sign-up.dto';
import { SignInDto } from './dto/sign-in.dto';

@ApiTags('auth')
@Controller('api/auth')
export class AuthDocsController {
  @Post('sign-up/email')
  @ApiOperation({ operationId: 'signUp' })
  @ApiResponse({ status: 200 })
  signUp(@Body() _dto: SignUpDto) {}

  @Post('sign-in/email')
  @ApiOperation({ operationId: 'signIn' })
  @ApiResponse({ status: 200 })
  signIn(@Body() _dto: SignInDto) {}
}
