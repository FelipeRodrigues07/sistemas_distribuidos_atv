import {
  Body,
  Controller,
  HttpCode,
  HttpException,
  HttpStatus,
  Post,
} from '@nestjs/common';

type LoginRequestBody = {
  username?: string;
  password?: string;
};

@Controller()
export class AppController {
  private readonly validUsername = 'admin';
  private readonly validPassword = '123456';

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() body: LoginRequestBody) {
    if (!body || !body.username || !body.password) {
      throw new HttpException('Bad Request', HttpStatus.BAD_REQUEST);
    }

    const { username, password } = body;

    if (
      username === this.validUsername &&
      password === this.validPassword
    ) {
      return { message: 'Login realizado com sucesso.' };
    }

    throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
  }
}
