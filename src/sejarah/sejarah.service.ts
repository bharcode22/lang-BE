import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateSejarahDto } from './dto/create-sejarah.dto';
import { UpdateSejarahDto } from './dto/update-sejarah.dto';
import { TranslationService } from '../translateService/translation.service';

@Injectable()
export class SejarahService {
  constructor(
    private prisma: PrismaService, 
    private translationService: TranslationService
  ) {}

async create(createSejarahDto: any) {
  const baseLang = 'id';
  const targetLangs = ['en', 'fr', 'de'];

  const translations = await Promise.all(
    targetLangs.map(async (lang) => {
      const title = await this.translationService.translateText(
        createSejarahDto.title,
        lang,
        baseLang,
      );
      const description = await this.translationService.translateText(
        createSejarahDto.description,
        lang,
        baseLang,
      );
      return { lang, title, description };
    }),
  );

  const data = await this.prisma.sejarahKebudayaan.create({
    data: {
      translations: {
        create: [
          { 
            lang: baseLang, 
            title: createSejarahDto.title, 
            description: createSejarahDto.description 
          },
          ...translations,
        ],
      },
    },
    include: { translations: true },
  });

  return data;
}

  async findAll(lang: string) {
    const data = await this.prisma.sejarahKebudayaan.findMany({
      include: {
        translations: {
          where: {
            lang: lang
          }
        }
      }
    })
    return data
  }

  findOne(id: number) {
    return `This action returns a #${id} sejarah`;
  }

  update(id: number, updateSejarahDto: UpdateSejarahDto) {
    return `This action updates a #${id} sejarah`;
  }

  remove(id: number) {
    return `This action removes a #${id} sejarah`;
  }
}
