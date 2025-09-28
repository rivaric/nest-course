import { AppDataSource } from './typeorm.config';

const ormSeedConfig = {
  ...AppDataSource.options,
  migrations: ['src/seeds/**/*{.ts,.js}'],
  synchronize: false,
  migrationsRun: true,
};

export default ormSeedConfig;
