import { Transform } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsString, Max, Min } from 'class-validator';

export class AddAssetDto {
  @IsNotEmpty()
  @IsString()
  @Transform(({ value }) => value.toUpperCase())
  symbol: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  @Max(1_000_000)
  quantity: number;

  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  @Max(1_000_000)
  priceOnPurchase: number;
}
