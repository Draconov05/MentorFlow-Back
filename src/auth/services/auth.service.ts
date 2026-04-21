import * as bcrypt from 'bcrypt';
import { Injectable } from "@nestjs/common";
import { UserAuth, UserAuthResponse } from "@back-auth/interfaces";
import { UsersService } from "@back-users/services";
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  public constructor(
    private readonly userService: UsersService,
    private readonly jwtService: JwtService
  ) {}

  public async autenticateUser(user: UserAuth): Promise<UserAuthResponse> {
    const foundUser = await this.userService.findOne({ email: user.email });
    const isMatch = foundUser ? await bcrypt.compare(user.password, foundUser.passwordHash) : false;
    
    let token = '';
    if (foundUser && isMatch) {
      token = this.jwtService.sign({ email: foundUser.email, sub: foundUser.cpf });
    }

    return {
      message: (foundUser && isMatch) ? 'Autenticação realizada com sucesso' : 'Falha na autenticação',
      token: token,
      user_email: user.email,
      success: !!foundUser && isMatch
    };
  }
}