import { Module } from '@nestjs/common';
import { SejarahService } from './sejarah.service';
import { SejarahController } from './sejarah.controller';
import { PrismaModule } from '../../prisma/prisma.module';
import { TranslationModule  } from '../translateService/translation.module';

@Module({
  imports: [
    PrismaModule, 
    TranslationModule
  ],
  controllers: [
    SejarahController
  ],
  providers: [
    SejarahService
  ],
})
export class SejarahModule {}
