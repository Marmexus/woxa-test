import { IsNotEmpty, IsString, Min } from "class-validator";

export class LoginDto {
    @IsNotEmpty()
    @IsString()
    username: string;

    @IsNotEmpty()
    @IsString()
    // @Min(6, { message: 'Password required minimum 6 characters' }) // TODO: Fix
    password: string;
}