import { env } from '@/lib/env/server';
import { neon } from '@neondatabase/serverless';
import { relations } from './relations';
import { drizzle } from 'drizzle-orm/neon-http';

const client = neon(env.DATABASE_URL);
const db = drizzle({ client, relations });
export default db;
