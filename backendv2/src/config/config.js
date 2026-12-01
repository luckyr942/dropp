import 'dotenv/config';
import { z }  from 'zod';

const envSchema = z.object({
    PORT: z.coerce.number().int().default(4525),
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    DEFAULT_CITY: z.string().default('Delhi_NCR'),
})
