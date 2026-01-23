import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './strategies/jwt.strategy';
import { Users } from 'src/database/entities/users.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BcryptService } from './services/bcrypt.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Users]),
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
  providers: [AuthService, BcryptService, JwtStrategy],
})
export class AuthModule { }
