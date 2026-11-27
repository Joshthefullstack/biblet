import { Options, Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import * as dbConfig from '../db/config';


dotenv.config();

const config = (
  dbConfig as unknown as Record<string, Options & { url: string }>
)[process.env.NODE_ENV ?? 'development'];

const { url, ...options } = config;
const connection: Sequelize = new Sequelize(url, options);

export default connection;