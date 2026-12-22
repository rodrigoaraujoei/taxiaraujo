import * as migration_20261222_091537_initial from './20261222_091537_initial';

export const migrations = [
  {
    up: migration_20261222_091537_initial.up,
    down: migration_20261222_091537_initial.down,
    name: '20261222_091537_initial'
  },
];
