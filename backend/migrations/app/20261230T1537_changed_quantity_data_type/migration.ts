#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/35cd6daa44d350d4811ed1c6fe9eac24c7cdcc7fe2de90d3c95164322db39df9/contract';
import endContract from '../../snapshots/35cd6daa44d350d4811ed1c6fe9eac24c7cdcc7fe2de90d3c95164322db39df9/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/f6133c701c2410fe273763ec4f76ed9e0d868c96738f1b4f988c7e82665bfddb/contract';
import startContract from '../../snapshots/f6133c701c2410fe273763ec4f76ed9e0d868c96738f1b4f988c7e82665bfddb/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, placeholder } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameTable({ schema: 'public', table: 'Inventory', to: 'inventory' }),
      this.dropConstraint({
        schema: 'public',
        table: 'inventory',
        constraint: 'Inventory_quantity_key',
      }),
      this.dropDefault({ schema: 'public', table: 'inventory', column: 'id' }),
      this.alterColumnType({
        schema: 'public',
        table: 'inventory',
        column: 'id',
        type: 'uuid',
        using: placeholder('Inventory.id:convert'),
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'inventory',
        column: 'name',
        type: 'character varying(255)',
        using: placeholder('Inventory.name:convert'),
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'inventory',
        column: 'quantity',
        type: 'int4',
        using: placeholder('Inventory.quantity:convert'),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
