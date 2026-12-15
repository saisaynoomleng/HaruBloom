import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { env } from '@/lib/env/server';
import { relations } from './relations';

const client = neon(env.DATABASE_URL);
const db = drizzle({ client, relations });
export default db;
