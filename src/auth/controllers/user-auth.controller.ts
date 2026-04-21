import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from '@back-users/services';
import { CreateUserDto } from '@back-users/dto';
import { UserAuth } from '@back-auth/interfaces';
import { AuthService } from '@back-auth/services/auth.service';
import { GenericResponse } from '@back-shared/interfaces';
// import { JwtAuthGuard } from '@back-auth/jwt-auth.guard';

@ApiTags('Autenticação')
@Controller('user/auth')
export class UserAuthController {
  public constructor(private readonly userService: UsersService, private readonly authService: AuthService) {}

  @ApiOperation({ summary: 'Autentica o usuário e retorna o token JWT' })
  @Post('login')
  // @UseGuards(JwtAuthGuard)
  // @ApiBearerAuth()
  public async userAuthenticate(@Body() user: UserAuth): Promise<any> {
    return this.authService.autenticateUser(user);
  }

  @ApiOperation({ summary: 'Registra um novo usuário no sistema' })
  @Post('register')
  public async handleUserRegister(@Body() user: CreateUserDto): Promise<GenericResponse<any>> {
    return this.userService.create(user);
  }
}
