import axios from 'axios';
import { loadConfig } from '../utils/config.js';

export interface OllamaResponse {
    response: string;
    done: boolean;
}

export class OllamaClient {
    constructor(private readonly config = loadConfig()) { }

    get model(): string {
        return this.config.ollamaModel;
    }

    async generate(prompt: string): Promise<OllamaResponse> {
        const baseUrl = this.config.ollamaBaseUrl.replace(/\/$/, '');
        const response = await axios.post<OllamaResponse>(`${baseUrl}/api/generate`, {
            model: this.config.ollamaModel,
            prompt,
            stream: false,
        });

        return response.data;
    }

    async isAvailable(): Promise<boolean> {
        try {
            const response = await axios.get(`${this.config.ollamaBaseUrl.replace(/\/$/, '')}/api/tags`);
            return Array.isArray(response.data?.models) && response.data.models.length > 0;
        } catch {
            return false;
        }
    }
}
