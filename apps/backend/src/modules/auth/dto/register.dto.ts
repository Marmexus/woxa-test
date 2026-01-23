import { IsNotEmpty, IsSemVer, IsString } from "class-validator";

export class RegisterDto {
    @IsNotEmpty()
    @IsString()
    username: string;

    @IsNotEmpty()
    @IsString()
    // @Min(6, { message: 'Password required minimum 6 characters' }) // TODO: Fix
    password: string;

    @IsNotEmpty()
    @IsString()
    name: string;
}