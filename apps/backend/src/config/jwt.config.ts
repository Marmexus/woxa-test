import { registerAs } from '@nestjs/config';

export interface IJwtConfig {
  secret: string;
  issuer: string;
  audience: string;
  expiresIn: number;
  refreshSecret: string;
  refreshExpiresIn: number;
}

export const jwtConfig = registerAs(
  'jwtConfig',
  (): IJwtConfig => ({
    secret: process.env.ACCESS_TOKEN_SECRET,
    issuer: process.env.JWT_ISSUER,
    audience: process.env.JWT_AUDIENCE,
    expiresIn: Number(process.env.ACCESS_TOKEN_TTL) || 300,
    refreshSecret: process.env.REFRESH_TOKEN_SECRET,
    refreshExpiresIn: Number(process.env.REFRESH_TOKEN_TTL) || 604800,
  }),
);
