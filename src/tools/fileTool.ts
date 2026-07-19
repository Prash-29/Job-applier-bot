import { promises as fs } from 'fs';
import path from 'path';
import { Tool } from '../types/tool.js';

export class FileTool implements Tool {
    name = 'file';
    description = 'Reads and writes local files.';

    async execute(input: unknown): Promise<unknown> {
        const payload = input as { path?: string; content?: string; mode?: 'read' | 'write' };
        const targetPath = payload.path ?? path.join(process.cwd(), 'jobpilot-output.txt');

        if (payload.mode === 'write') {
            await fs.writeFile(targetPath, payload.content ?? '', 'utf8');
            return { path: targetPath, written: true };
        }

        const content = await fs.readFile(targetPath, 'utf8');
        return { path: targetPath, content };
    }
}
