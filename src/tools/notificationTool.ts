import { Tool } from '../types/tool.js';

export class NotificationTool implements Tool {
    name = 'notification';
    description = 'Sends a notification to the user.';

    async execute(input: unknown): Promise<unknown> {
        const payload = input as { message?: string };
        return { sent: true, message: payload.message ?? 'No message provided' };
    }
}
