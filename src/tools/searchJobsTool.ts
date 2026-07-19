import { Tool } from '../types/tool.js';

export class SearchJobsTool implements Tool {
    name = 'searchJobs';
    description = 'Searches for relevant jobs using structured filters.';

    async execute(input: unknown): Promise<unknown> {
        const payload = input as {
            query?: string;
            filters?: Record<string, unknown>;
        };

        return {
            query: payload.query ?? 'software engineer',
            filters: payload.filters ?? {},
            results: [
                {
                    title: 'Senior TypeScript Engineer',
                    company: 'Northstar Labs',
                    location: 'Remote',
                    score: 0.91,
                },
            ],
        };
    }
}
