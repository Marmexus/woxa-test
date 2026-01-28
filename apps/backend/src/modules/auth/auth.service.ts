import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { RefreshToken } from 'src/database/entities/refresh-token.entity';
import { Users } from 'src/database/entities/users.entity';
import { IsNull, Repository } from 'typeorm';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { BcryptService } from './services/bcrypt.service';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Users) private readonly usersRepository: Repository<Users>,
    private readonly bcryptService: BcryptService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    @InjectRepository(RefreshToken)
    private readonly refreshTokenRepository: Repository<RefreshToken>,
  ) {}

  // Login
  async login(loginDto: LoginDto) {
    const { username, password } = loginDto;

    // Find user
    const user = await this.usersRepository.findOne({
      where: { username },
      select: ['id', 'username', 'password'],
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check password
    const isPasswordMatch = await this.bcryptService.compare(password, user.password);

    if (!isPasswordMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Sign tokens
    const { accessToken, refreshToken } = await this.generateTokens(user.id, user.username);

    return {
      success: true,
      data: {
        id: user.id,
        username: user.username,
      },
      accessToken,
      refreshToken,
    };
  }

  async register(registerDto: RegisterDto) {
    const { username, password } = registerDto;

    // Find user to prevent duplicate username
    const existUser = await this.usersRepository.findOne({ where: { username } });

    if (existUser) {
      throw new ConflictException('Username already exists');
    }

    // Hash password
    const hashedPassword = await this.bcryptService.hash(password);

    // Create user
    const user = this.usersRepository.create({ username, password: hashedPassword });

    await this.usersRepository.save(user);

    return {
      success: true,
      data: {
        id: user.id,
        username: user.username,
      },
    };
  }

  // Refresh token
  async refreshToken(userId: number, username: string, refreshToken: string) {
    const refreshTokenEntity = await this.refreshTokenRepository.findOne({
      where: { user_id: userId, revoke_at: IsNull() },
      select: { token: true },
    });

    if (!refreshTokenEntity) {
      throw new UnauthorizedException();
    }

    const isValid = await this.bcryptService.compare(refreshToken, refreshTokenEntity.token);

    if (!isValid) throw new UnauthorizedException();

    return this.generateTokens(userId, username);
  }

  async generateTokens(userId: number, username: string) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(
        {
          sub: userId,
          username,
        },
        {
          secret: this.configService.get<string>('jwtConfig.secret'),
          audience: this.configService.get<string>('jwtConfig.audience'),
          issuer: this.configService.get<string>('jwtConfig.issuer'),
          expiresIn: this.configService.get<number>('jwtConfig.expiresIn'),
        },
      ),
      this.signRefreshToken(userId, username),
    ]);

    return {
      accessToken,
      refreshToken,
    };
  }

  private async signRefreshToken(userId: number, username: string) {
    const token = await this.jwtService.signAsync(
      {
        sub: userId,
        username,
      },
      {
        secret: this.configService.get<string>('jwtConfig.refreshSecret'),
        audience: this.configService.get<string>('jwtConfig.audience'),
        issuer: this.configService.get<string>('jwtConfig.issuer'),
        expiresIn: this.configService.get<number>('jwtConfig.refreshExpiresIn'),
      },
    );

    // Hash token
    const hashedToken = await this.bcryptService.hash(token);

    // Remove previous refresh token
    const existingRefreshToken = await this.refreshTokenRepository.findOne({
      where: { user_id: userId },
      select: { id: true },
    });

    if (existingRefreshToken) {
      await this.refreshTokenRepository.update(existingRefreshToken.id, {
        revoke_at: new Date(),
      });
    }

    // Store in db
    const refreshToken = new RefreshToken();
    refreshToken.token = hashedToken;
    refreshToken.user_id = userId;
    await this.refreshTokenRepository.save(refreshToken);

    return token;
  }
}
