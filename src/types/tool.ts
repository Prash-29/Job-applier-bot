export interface Tool {
    name: string;
    description: string;
    execute(_input: unknown): Promise<unknown>;
}
