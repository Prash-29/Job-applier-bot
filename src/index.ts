import { createApp } from './api/app.js';
import { CronScheduler } from './scheduler/cronScheduler.js';
import { Agent } from './agent/agent.js';
import { SearchJobsTool } from './tools/searchJobsTool.js';
import { ApplyJobTool } from './tools/applyJobTool.js';
import { ResumeTool } from './tools/resumeTool.js';
import { CoverLetterTool } from './tools/coverLetterTool.js';
import { BrowserTool } from './tools/browserTool.js';
import { FileTool } from './tools/fileTool.js';
import { NotificationTool } from './tools/notificationTool.js';
import { OllamaClient } from './llm/ollamaClient.js';
import { loadConfig } from './utils/config.js';
import logger from './utils/logger.js';

const config = loadConfig();
const app = createApp();
const ollamaClient = new OllamaClient();
const agent = new Agent(
    [
        new SearchJobsTool(),
        new ApplyJobTool(),
        new ResumeTool(),
        new CoverLetterTool(),
        new BrowserTool(),
        new FileTool(),
        new NotificationTool(),
    ],
    {
        generate: async (prompt: string) => {
            const response = await ollamaClient.generate(prompt);
            return response.response;
        },
    },
);
const scheduler = new CronScheduler(agent);

scheduler.start();

app.listen(config.port, () => {
    logger.info(`JobPilot listening on port ${config.port}`);
    logger.info(`Using Ollama model ${ollamaClient.model} at ${config.ollamaBaseUrl}`);
});
