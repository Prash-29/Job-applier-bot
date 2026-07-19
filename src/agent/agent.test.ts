import { describe, expect, it } from 'vitest';
import { Agent } from './agent.js';
import { SearchJobsTool } from '../tools/searchJobsTool.js';
import { NotificationTool } from '../tools/notificationTool.js';

describe('Agent', () => {
    it('selects search tools for search goals', async () => {
        const agent = new Agent([new SearchJobsTool(), new NotificationTool()]);
        const result = await agent.run('Search for remote TypeScript jobs');

        expect(result.response).toContain('searchJobs');
    });

    it('uses a planner response when an LLM client is provided', async () => {
        const planningClient = {
            generate: async () => 'searchJobs,notification',
        };
        const agent = new Agent([new SearchJobsTool(), new NotificationTool()], planningClient as any);
        const result = await agent.run('Search for remote TypeScript jobs');

        expect(result.toolResults.map((entry) => entry.name)).toContain('searchJobs');
    });

    it('returns a notification fallback for unsupported goals', async () => {
        const agent = new Agent([new NotificationTool()]);
        const result = await agent.run('Remind me about something');

        expect(result.response).toContain('notification');
    });
});

