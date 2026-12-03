import dotenv from 'dotenv';
import * as models from './models';

dotenv.config();

export default async () => {
  const allModels = Object.values(models);
  if (allModels[0]) {
    await allModels[0].sequelize?.query(
      'CREATE EXTENSION IF NOT EXISTS "uuid-ossp";',
    );
  }
  for (const model of allModels) {
    await model.sync();
    console.log('Done Syncing model', model.name);
  }
  return;
};
