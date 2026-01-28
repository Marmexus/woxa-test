import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssetTransactions } from 'src/database/entities/asset-transactions.entity';
import { PortfolioController } from './portfolio.controller';
import { PortfolioService } from './portfolio.service';
import { Users } from 'src/database/entities/users.entity';
import { AssetService } from './services/asset.service';

@Module({
  imports: [TypeOrmModule.forFeature([Users, AssetTransactions]), HttpModule],
  controllers: [PortfolioController],
  providers: [PortfolioService, AssetService],
  exports: [PortfolioService],
})
export class PortfolioModule { }
