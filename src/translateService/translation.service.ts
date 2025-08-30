import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class TranslationService {
    private baseUrl = process.env.LIBER_TRANSLATE_URL;

    async getLanguages(): Promise<any[]> {
        const response = await axios.get(`${this.baseUrl}/languages`);
        return response.data;
    }

    async translateText(
        text       : string,
        targetLang : string,
        sourceLang : string = 'id',
    ): Promise<string> {
        const response = await axios.post(`${this.baseUrl}/translate`, {
            q      : text,
            source : sourceLang,
            target : targetLang,
            format : 'text',
        });

        return response.data.translatedText;
    }
}
