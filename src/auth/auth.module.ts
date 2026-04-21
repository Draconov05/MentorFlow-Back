import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { UserAuthController } from '@back-auth/controllers';
import { UsersModule } from '@back-users/users.module';
import { AuthService } from './services/auth.service';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  controllers: [UserAuthController],
  imports: [
    UsersModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET') || 'chave-secreta-fallback',
        signOptions: { expiresIn: '12h' },
      }),
    })
  ],
  providers: [AuthService, JwtStrategy], 
  exports: [AuthService, PassportModule],
})
export class AuthModule {}
