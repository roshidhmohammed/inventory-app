#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/108a649b7d1c59081a19f6a5d7745112590ecba4a920a3aed6dd4a309bfc7b76/contract';
import endContract from '../../snapshots/108a649b7d1c59081a19f6a5d7745112590ecba4a920a3aed6dd4a309bfc7b76/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/35cd6daa44d350d4811ed1c6fe9eac24c7cdcc7fe2de90d3c95164322db39df9/contract';
import startContract from '../../snapshots/35cd6daa44d350d4811ed1c6fe9eac24c7cdcc7fe2de90d3c95164322db39df9/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addCheckConstraint({
        schema: 'public',
        table: 'inventory',
        constraint: 'inventory_name_not_blank_3cead397',
        expression: sql`char_length(trim(name)) > 0`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'inventory',
        constraint: 'inventory_quantity_positive_4402679f',
        expression: sql`quantity > 0`,
      }),
      this.addUnique({
        schema: 'public',
        table: 'inventory',
        constraint: 'inventory_name_unique',
        columns: ['name'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
