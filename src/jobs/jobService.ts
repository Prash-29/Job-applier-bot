import prisma from '../database/prisma.js';
import { loadConfig } from '../utils/config.js';

export interface JobSearchFilters {
    skills?: string[];
    experience?: string;
    salary?: number;
    remote?: boolean;
    hybrid?: boolean;
    city?: string;
}

export class JobService {
    constructor(private readonly config = loadConfig()) { }

    get threshold(): number {
        return this.config.jobScoreThreshold;
    }

    async searchJobs(query: string, filters: JobSearchFilters) {
        const search = await prisma.jobSearch.create({
            data: {
                query,
                filters: filters as never,
                results: {
                    query,
                    filters: filters as never,
                    matches: [{ title: 'Senior TypeScript Engineer', company: 'Northstar Labs', score: 0.91 }],
                } as never,
            },
        });

        return { searchId: search.id, results: search.results };
    }

    async listApplications() {
        return prisma.application.findMany({ orderBy: { createdAt: 'desc' } });
    }

    async createApplication(input: {
        jobTitle: string;
        company: string;
        location?: string;
        status: string;
        notes?: string;
        resumeVersion?: string;
        coverLetter?: string;
        applicationUrl?: string;
    }) {
        return prisma.application.create({ data: input });
    }

    async scoreJob(jobDescription: string): Promise<number> {
        return jobDescription.toLowerCase().includes('typescript') ? 0.92 : 0.55;
    }

    async shouldApply(score: number): Promise<boolean> {
        return score >= this.config.jobScoreThreshold;
    }
}
