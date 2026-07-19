import dotenv from 'dotenv';

dotenv.config();

export interface AppConfig {
    port: number;
    nodeEnv: string;
    databaseUrl: string;
    ollamaBaseUrl: string;
    ollamaModel: string;
    jobScoreThreshold: number;
    browserHeadless: boolean;
}

export function loadConfig(): AppConfig {
    return {
        port: Number(process.env.PORT ?? 3000),
        nodeEnv: process.env.NODE_ENV ?? 'development',
        databaseUrl: process.env.DATABASE_URL ?? 'postgresql://postgres:postgres@localhost:5432/jobpilot',
        ollamaBaseUrl: process.env.OLLAMA_BASE_URL ?? 'http://localhost:11434',
        ollamaModel: process.env.OLLAMA_MODEL ?? 'qwen3',
        jobScoreThreshold: Number(process.env.JOB_SCORE_THRESHOLD ?? 0.7),
        browserHeadless: process.env.BROWSER_HEADLESS !== 'false',
    };
}
