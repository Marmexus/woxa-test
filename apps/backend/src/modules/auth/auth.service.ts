import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from 'src/database/entities/users.entity';
import { Repository } from 'typeorm';
import { LoginDto } from './dto/login.dto';
import { BcryptService } from './services/bcrypt.service';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(Users) private readonly usersRepository: Repository<Users>,
        private readonly bcryptService: BcryptService,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService) {
    }

    // Login
    async login(loginDto: LoginDto) {
        const { username, password } = loginDto;

        // Find user
        const user = await this.usersRepository.findOne({ where: { username }, select: ['id', 'username', 'password'] });

        if (!user) {
            throw new UnauthorizedException("Invalid credentials");
        }

        // Check password
        const isPasswordMatch = await this.bcryptService.compare(password, user.password);

        if (!isPasswordMatch) {
            throw new UnauthorizedException("Invalid credentials");
        }

        // Sign tokens
        const { accessToken, refreshToken } = await this.generateTokens(user.id, user.username);

        return {
            success: true,
            data: {
                id: user.id,
                username: user.username,
                name: user.name,
            },
            accessToken,
            refreshToken,
        }
    }

    async register(registerDto: RegisterDto) {
        const { username, password, name } = registerDto;

        // Find user to prevent duplicate username
        const existUser = await this.usersRepository.findOne({ where: { username } });

        if (existUser) {
            throw new ConflictException("Username already exists");
        }

        // Hash password
        const hashedPassword = await this.bcryptService.hash(password);

        // Create user
        const user = this.usersRepository.create({ username, password: hashedPassword, name });

        await this.usersRepository.save(user);

        // // Sign tokens
        // const { accessToken, refreshToken } = await this.generateTokens(user.id, user.username);

        return {
            success: true,
            data: {
                id: user.id,
                username: user.username,
                name: user.name,
            },
            // accessToken,
            // refreshToken,
        }
    }

    async generateTokens(userId: number, username: string) {
        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync({
                sub: userId,
                username,
            }, { secret: this.configService.get<string>('jwtConfig.secret'), audience: this.configService.get<string>('jwtConfig.audience'), issuer: this.configService.get<string>('jwtConfig.issuer'), expiresIn: this.configService.get<number>('jwtConfig.expiresIn') }),
            this.signRefreshToken(userId, username),
        ]);

        return {
            accessToken,
            refreshToken,
        };
    }

    private async signRefreshToken(userId: number, username: string) {
        // TODO: Add refresh token to db or redis
        return this.jwtService.signAsync({
            sub: userId,
            username,
        }, { secret: this.configService.get<string>('jwtConfig.refreshSecret'), audience: this.configService.get<string>('jwtConfig.audience'), issuer: this.configService.get<string>('jwtConfig.issuer'), expiresIn: this.configService.get<number>('jwtConfig.refreshExpiresIn') });
    }
}
