import { HttpService } from '@nestjs/axios';
import { BadRequestException, Injectable } from '@nestjs/common';
import { AxiosError } from 'axios';
import { catchError, firstValueFrom } from 'rxjs';

const ASSET_API_URL = process.env.ASSET_API_URL;

export interface IAsset {
  symbol: string;
  name: string;
  description: string;
  logoUrl: string;
  currentPrice: number;
  type: string;
}

@Injectable()
export class AssetService {
  constructor(private readonly httpService: HttpService) {}

  async getAssets(): Promise<IAsset[]> {
    const { data } = await firstValueFrom(
      this.httpService.get(`${ASSET_API_URL}`).pipe(
        catchError((error: AxiosError) => {
          console.error(error.response.data);
          throw new BadRequestException(error.response.data);
        }),
      ),
    );

    return data.data.map((asset) => ({
      symbol: asset.Symbol,
      name: asset.Name,
      description: asset.Description,
      logoUrl: asset['Logo Url'],
      currentPrice: asset['Current Price'],
      type: asset.Type,
    }));
  }

  async getAssetBySymbol(symbol: string): Promise<IAsset> {
    const { data } = await firstValueFrom(
      this.httpService.get(`${ASSET_API_URL}/symbol/${symbol}`).pipe(
        catchError((error: AxiosError) => {
          console.log(error.response.data);
          throw new BadRequestException(error.response.data);
        }),
      ),
    );

    return {
      symbol: data.data.Symbol,
      name: data.data.Name,
      description: data.data.Description,
      logoUrl: data.data['Logo Url'],
      currentPrice: data.data['Current Price'],
      type: data.data.type,
    };
  }
}
