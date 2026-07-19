import cron from 'node-cron';
import { Agent } from '../agent/agent.js';
import logger from '../utils/logger.js';

export class CronScheduler {
    constructor(private readonly agent: Agent) { }

    get scheduledAgent(): Agent {
        return this.agent;
    }

    start() {
        cron.schedule('0 8 * * *', async () => {
            logger.info('Running morning job search schedule');
            const result = await this.agent.run('Search new jobs and notify the user');
            logger.info('Morning job search completed', { result });
        });
    }
}
