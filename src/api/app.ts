import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { Agent } from '../agent/agent.js';
import { JobService } from '../jobs/jobService.js';
import { SearchJobsTool } from '../tools/searchJobsTool.js';
import { ApplyJobTool } from '../tools/applyJobTool.js';
import { ResumeTool } from '../tools/resumeTool.js';
import { CoverLetterTool } from '../tools/coverLetterTool.js';
import { BrowserTool } from '../tools/browserTool.js';
import { FileTool } from '../tools/fileTool.js';
import { NotificationTool } from '../tools/notificationTool.js';
import { OllamaClient } from '../llm/ollamaClient.js';
import logger from '../utils/logger.js';

export function createApp() {
    const app = express();
    app.use(cors());
    app.use(helmet());
    app.use(express.json());

    const tools = [
        new SearchJobsTool(),
        new ApplyJobTool(),
        new ResumeTool(),
        new CoverLetterTool(),
        new BrowserTool(),
        new FileTool(),
        new NotificationTool(),
    ];

    const ollamaClient = new OllamaClient();
    const agent = new Agent(tools, {
        generate: async (prompt: string) => {
            const response = await ollamaClient.generate(prompt);
            return response.response;
        },
    });
    const jobService = new JobService();

    app.post('/agent/chat', async (req, res) => {
        try {
            const { goal } = req.body as { goal: string };
            const result = await agent.run(goal);
            res.json(result);
        } catch (error) {
            logger.error('Agent chat failed', { error });
            res.status(500).json({ error: 'Agent chat failed' });
        }
    });

    app.post('/jobs/search', async (req, res) => {
        try {
            const { query, filters } = req.body as { query: string; filters: Record<string, unknown> };
            const result = await jobService.searchJobs(query, filters as any);
            res.json(result);
        } catch (error) {
            logger.error('Search failed', { error });
            res.status(500).json({ error: 'Search failed' });
        }
    });

    app.post('/jobs/apply', async (req, res) => {
        try {
            const { jobTitle, company, location, notes, resumeVersion, coverLetter, applicationUrl } = req.body;
            const application = await jobService.createApplication({
                jobTitle,
                company,
                location,
                status: 'awaiting-confirmation',
                notes,
                resumeVersion,
                coverLetter,
                applicationUrl,
            });
            res.json(application);
        } catch (error) {
            logger.error('Application failed', { error });
            res.status(500).json({ error: 'Application failed' });
        }
    });

    app.get('/jobs', async (_req, res) => {
        res.json({ message: 'Job search endpoint ready' });
    });

    app.get('/applications', async (_req, res) => {
        try {
            const applications = await jobService.listApplications();
            res.json(applications);
        } catch (error) {
            logger.error('Failed to list applications', { error });
            res.status(500).json({ error: 'Failed to list applications' });
        }
    });

    return app;
}
