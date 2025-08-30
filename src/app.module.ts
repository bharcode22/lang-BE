import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from '../prisma/prisma.module';
import { SejarahModule } from './sejarah/sejarah.module';

@Module({
  imports: [
    PrismaModule,
    SejarahModule
  ],
  controllers: [
    AppController
  ],
  providers: [
    AppService, 
  ],
})
export class AppModule {}
