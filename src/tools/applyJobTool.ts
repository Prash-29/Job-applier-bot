import { Tool } from '../types/tool.js';

export class ApplyJobTool implements Tool {
    name = 'applyJob';
    description = 'Applies to a job after confirmation.';

    async execute(input: unknown): Promise<unknown> {
        const payload = input as { jobId?: string; confirmed?: boolean };
        return {
            jobId: payload.jobId ?? 'job-1',
            applied: payload.confirmed ?? false,
            status: payload.confirmed ? 'submitted' : 'awaiting-confirmation',
        };
    }
}
