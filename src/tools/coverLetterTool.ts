import { Tool } from '../types/tool.js';

export class CoverLetterTool implements Tool {
    name = 'coverLetter';
    description = 'Generates a cover letter for a role.';

    async execute(input: unknown): Promise<unknown> {
        const payload = input as { company?: string; jobTitle?: string };
        return {
            coverLetter: `Cover letter for ${payload.jobTitle ?? 'the role'} at ${payload.company ?? 'the company'}`,
        };
    }
}
