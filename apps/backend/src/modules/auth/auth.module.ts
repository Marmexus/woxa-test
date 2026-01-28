import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RefreshToken } from 'src/database/entities/refresh-token.entity';
import { Users } from 'src/database/entities/users.entity';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { BcryptService } from './services/bcrypt.service';
import { JwtStrategy } from './strategies/jwt.strategy';
import { JwtRefreshStrategy } from './strategies/jwt-refresh.strategy';

@Module({
  imports: [
    TypeOrmModule.forFeature([Users, RefreshToken]),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('jwtConfig.secret'),
        signOptions: {
          expiresIn: configService.get<number>('jwtConfig.expiresIn'),
          issuer: configService.get<string>('jwtConfig.issuer'),
          audience: configService.get<string>('jwtConfig.audience'),
          algorithm: 'HS256',
        },
      }),
      imports: [ConfigModule],
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, BcryptService, JwtStrategy, JwtRefreshStrategy],
})
export class AuthModule {}
