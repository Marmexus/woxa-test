import { IsNotEmpty, IsNumber, IsString, Max, Min } from 'class-validator';

export class EditAssetDto {
  @IsString()
  @IsNotEmpty()
  symbol: string;

  @IsNumber()
  @Min(1)
  @Max(1_000_000)
  @IsNotEmpty()
  quantity: number;
}
