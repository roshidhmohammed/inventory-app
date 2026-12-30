#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/f6133c701c2410fe273763ec4f76ed9e0d868c96738f1b4f988c7e82665bfddb/contract';
import endContract from '../../snapshots/f6133c701c2410fe273763ec4f76ed9e0d868c96738f1b4f988c7e82665bfddb/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Inventory',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('quantity', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Inventory',
        constraint: 'Inventory_quantity_key',
        columns: ['quantity'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
