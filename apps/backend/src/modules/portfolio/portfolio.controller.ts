import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Put,
  Request,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/common/guards/jwt-auth.guard';
import { AddAssetDto } from './dto/add-asset.dto';
import { EditAssetDto } from './dto/edit-asset.dto';
import { PortfolioService } from './portfolio.service';
import { AssetService } from './services/asset.service';

@Controller('portfolio')
export class PortfolioController {
  constructor(
    private readonly portfolioService: PortfolioService,
    private readonly assetService: AssetService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async getPortfolio(@Request() req) {
    const userId = req.user.userId;
    return this.portfolioService.getPortfolio(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('assets')
  @HttpCode(HttpStatus.CREATED)
  async addAssetToPortfolio(@Body() addAssetDto: AddAssetDto, @Request() req) {
    const userId = req.user.userId;
    return this.portfolioService.addAssetToPortfolio(addAssetDto, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Put('assets')
  @HttpCode(HttpStatus.OK)
  async editAsset(@Body() editAssetDto: EditAssetDto, @Request() req) {
    const userId = req.user.userId;
    return this.portfolioService.editAsset(editAssetDto, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('assets')
  @HttpCode(HttpStatus.OK)
  async deleteAsset(@Body('symbol') symbol: string, @Request() req) {
    const userId = req.user.userId;
    return this.portfolioService.deleteAsset(symbol, userId);
  }

  @Get('assets')
  @HttpCode(HttpStatus.OK)
  async getAssets() {
    return this.assetService.getAssets();
  }

  // @Get('asset/:symbol')
  // async getAssetBySymbol(@Param('symbol') symbol: string) {
  //   return this.assetService.getAssetBySymbol(symbol);
  // }
}
