import { IsNotEmpty, IsString, Min } from 'class-validator';

export class RegisterDto {
  @IsNotEmpty()
  @IsString()
  username: string;

  @IsNotEmpty()
  @IsString()
  @Min(6, { message: 'Password must be at least 6 characters' })
  password: string;
}
