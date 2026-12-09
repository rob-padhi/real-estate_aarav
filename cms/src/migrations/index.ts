import * as migration_20261202_164229_initial from './20261202_164229_initial';
import * as migration_20261202_170546_unit_prices from './20261202_170546_unit_prices';

export const migrations = [
  {
    up: migration_20261202_164229_initial.up,
    down: migration_20261202_164229_initial.down,
    name: '20261202_164229_initial',
  },
  {
    up: migration_20261202_170546_unit_prices.up,
    down: migration_20261202_170546_unit_prices.down,
    name: '20261202_170546_unit_prices'
  },
];
