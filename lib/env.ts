import { z } from 'zod'

const envSchema = z.object({
  DEMO_MODE: z.string().default('true'),
  DATABASE_URL: z.string().default('file:./dev.db'),
  AUTH_SECRET: z.string().optional(),
  NEXTAUTH_URL: z.string().default('http://localhost:3000'),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  LIVEKIT_URL: z.string().optional(),
  LIVEKIT_API_KEY: z.string().optional(),
  LIVEKIT_API_SECRET: z.string().optional(),
  S3_REGION: z.string().default('ca-central-1'),
  S3_BUCKET: z.string().optional(),
  S3_ACCESS_KEY_ID: z.string().optional(),
  S3_SECRET_ACCESS_KEY: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  TWILIO_ACCOUNT_SID: z.string().optional(),
  TWILIO_AUTH_TOKEN: z.string().optional(),
  TWILIO_MESSAGING_SERVICE_SID: z.string().optional(),
  POSTHOG_API_KEY: z.string().optional(),
  OPENAI_API_KEY: z.string().optional(),
  NEXT_PUBLIC_BASE_URL: z.string().default('http://localhost:3000'),
})

function getEnvConfig() {
  try {
    return envSchema.parse(process.env)
  } catch (error) {
    console.warn('Some environment variables are missing, using defaults for demo mode')
    return envSchema.parse({
      DEMO_MODE: 'true',
      DATABASE_URL: 'file:./dev.db',
      NEXTAUTH_URL: 'http://localhost:3000',
      NEXT_PUBLIC_BASE_URL: 'http://localhost:3000',
    })
  }
}

export const env = getEnvConfig()

export function isDemo() {
  return env.DEMO_MODE === 'true' || !env.AUTH_SECRET
}

export function hasStripe() {
  return !!env.STRIPE_SECRET_KEY && !isDemo()
}

export function hasLiveKit() {
  return !!env.LIVEKIT_API_KEY && !!env.LIVEKIT_API_SECRET && !isDemo()
}

export function hasEmail() {
  return !!env.RESEND_API_KEY && !isDemo()
}

export function hasSMS() {
  return !!env.TWILIO_ACCOUNT_SID && !!env.TWILIO_AUTH_TOKEN && !isDemo()
}

export function hasS3() {
  return !!env.S3_ACCESS_KEY_ID && !!env.S3_SECRET_ACCESS_KEY && !isDemo()
}

export function hasAnalytics() {
  return !!env.POSTHOG_API_KEY && !isDemo()
}

export function hasAI() {
  return !!env.OPENAI_API_KEY
}