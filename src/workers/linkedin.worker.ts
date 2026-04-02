/**
 * LinkedIn Automation Worker
 * Processes jobs from the BullMQ queue and executes automation steps via Playwright.
 * Run this file separately: `npx ts-node workers/linkedin.worker.ts`
 */

import { Worker, type Job } from 'bullmq'
import { chromium } from 'playwright'
import IORedis from 'ioredis'

const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379', {
    maxRetriesPerRequest: null,
})

interface LinkedInJob {
    campaignId: string
    leadId: string
    nodeType: 'send_message' | 'connect_request' | 'like_post' | 'follow' | 'wait'
    payload: {
        profileUrl?: string
        message?: string
        delayMs?: number
    }
}

const worker = new Worker<LinkedInJob>(
    'linkedin-automation',
    async (job: Job<LinkedInJob>) => {
        const { nodeType, payload } = job.data
        console.log(`[Worker] Processing job ${job.id} — type: ${nodeType}`)

        if (nodeType === 'wait') {
            await new Promise((r) => setTimeout(r, payload.delayMs || 5000))
            return { status: 'waited' }
        }

        const browser = await chromium.launch({ headless: true })
        const context = await browser.newContext()
        const page = await context.newPage()

        try {
            // Restore LinkedIn session cookies if stored
            // TODO: Load cookies from DB for the user's LinkedIn session

            if (nodeType === 'send_message' && payload.profileUrl) {
                await page.goto(payload.profileUrl)
                // TODO: Implement message sending flow
            }

            if (nodeType === 'connect_request' && payload.profileUrl) {
                await page.goto(payload.profileUrl)
                // TODO: Implement connect request flow
            }

            return { status: 'completed' }
        } finally {
            await browser.close()
        }
    },
    { connection, concurrency: 2 }
)

worker.on('completed', (job) => console.log(`[Worker] ✅ Job ${job.id} completed`))
worker.on('failed', (job, err) => console.error(`[Worker] ❌ Job ${job?.id} failed:`, err.message))

console.log('🚀 LinkedIn automation worker started')
