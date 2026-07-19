import { Tool } from '../types/tool.js';

export interface AgentExecutionResult {
    response: string;
    toolResults: Array<{ name: string; result: unknown }>;
}

export interface PlanningClient {
    generate(prompt: string): Promise<string>;
}

export class Agent {
    constructor(
        private readonly tools: Tool[],
        private readonly planningClient?: PlanningClient,
    ) { }

    get availableTools(): Tool[] {
        return this.tools;
    }

    async run(goal: string): Promise<AgentExecutionResult> {
        const selectedTools = await this.selectTools(goal);
        const toolResults: Array<{ name: string; result: unknown }> = [];

        for (const tool of selectedTools) {
            const result = await tool.execute({ goal });
            toolResults.push({ name: tool.name, result });
        }

        return {
            response: `Completed goal: ${goal}. Used tools: ${selectedTools.map((tool) => tool.name).join(', ')}`,
            toolResults,
        };
    }

    private async selectTools(goal: string): Promise<Tool[]> {
        if (this.planningClient) {
            try {
                const plan = await this.planningClient.generate(goal);
                const names = plan.split(',').map((entry) => entry.trim()).filter(Boolean);
                const resolved = names.map((name) => this.findTool(this.tools, name));
                if (resolved.length > 0) {
                    return resolved;
                }
            } catch {
                // Fall back to the deterministic rule set when Ollama is unavailable.
            }
        }

        const normalized = goal.toLowerCase();
        if (normalized.includes('apply')) {
            return [
                this.findTool(this.tools, 'searchJobs'),
                this.findTool(this.tools, 'resume'),
                this.findTool(this.tools, 'coverLetter'),
                this.findTool(this.tools, 'applyJob'),
            ];
        }

        if (normalized.includes('search')) {
            return [this.findTool(this.tools, 'searchJobs')];
        }

        return [this.findTool(this.tools, 'notification')];
    }

    private findTool(availableTools: Tool[], name: string): Tool {
        const tool = availableTools.find((candidate) => candidate.name === name);
        if (!tool) {
            throw new Error(`Tool not found: ${name}`);
        }
        return tool;
    }
}
