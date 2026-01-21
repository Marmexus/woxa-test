import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { AppConfig } from './config/config.module';
import { typeOrmOptions } from './database/data-source';

@Module({
  imports: [TypeOrmModule.forRoot(typeOrmOptions), AppConfig, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
