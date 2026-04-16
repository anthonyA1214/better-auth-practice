import { Provider } from '@nestjs/common';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { ConfigService } from '@nestjs/config';
import { EnvironmentVariables } from 'src/env.validation';
import * as schema from './schemas';

export const PG_CONNECTION = 'PG_CONNECTION';

export const DrizzleProvider: Provider = {
  provide: PG_CONNECTION,
  inject: [ConfigService],
  useFactory(configService: ConfigService<EnvironmentVariables, true>) {
    const pool = new Pool({
      connectionString: configService.getOrThrow('DATABASE_URL'),
    });
    return drizzle(pool, { schema, logger: true }) as NodePgDatabase<
      typeof schema
    >;
  },
};
