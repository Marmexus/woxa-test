import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppConfig } from './config/config.module';
import { typeOrmOptions } from './database/data-source';
import { AuthModule } from './modules/auth/auth.module';
import { PortfolioModule } from './modules/portfolio/portfolio.module';

@Module({
  imports: [TypeOrmModule.forRoot(typeOrmOptions), AppConfig, AuthModule, PortfolioModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
