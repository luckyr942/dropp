import 'dotenv/config';
import { setUncaughtExceptionCaptureCallback } from 'process';
import { z }  from 'zod';

const envSchema = z.object({
    PORT: z.coerce.number().int().default(4525),
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    DEFAULT_CITY: z.string().default('Delhi_NCR').transform((s) => s.toLowerCase()),
    MONGO_URI: z.string.min(1, 'MONGO_URI is required'),
})

setUncaughtExceptionCaptureCallback