import * as dotenv from 'dotenv';
import { resolve } from 'path';

// Load environment variables from .env file
dotenv.config({ path: resolve(__dirname, '../../../.env') });

export const env = {
    PORT: Number(process.env.PORT) || 4000
}

