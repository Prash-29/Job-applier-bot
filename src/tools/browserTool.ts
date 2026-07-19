import { chromium } from 'playwright';
import { Tool } from '../types/tool.js';

export class BrowserTool implements Tool {
    name = 'browser';
    description = 'Opens a browser page for job application automation.';

    async execute(input: unknown): Promise<unknown> {
        const payload = input as { url?: string };
        const browser = await chromium.launch({ headless: true });
        const page = await browser.newPage();
        await page.goto(payload.url ?? 'https://example.com');
        const title = await page.title();
        await browser.close();
        return { url: payload.url ?? 'https://example.com', title };
    }
}
