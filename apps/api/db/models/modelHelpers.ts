import { ModelStatic } from "sequelize";
import * as models from './index';
import { Sequelize } from 'sequelize';

export type Models = {
  [K in keyof typeof models]: ModelStatic<InstanceType<(typeof models)[K]>>;
};

export type ModelKeys = keyof Models;

export function getTypedModels(connection: Sequelize) {
  const typedModels: Models = {} as Models;

  Object.keys(models).forEach((key) => {
    if(connection.models[key]) {
      (typedModels as any)[key] = connection.models[key];
    }
  })


  return typedModels
}