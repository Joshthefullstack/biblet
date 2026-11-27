import { config } from 'dotenv';
config();

const dbOptions = {
  url: process.env.DATABASE_URL,
  dialectOptions: 
    process.env.NODE_ENV === 'development'
      ? undefined
      : {
        ssl: {
          require: true,
          rejectUnauthorized: false
        }
      }
};


module.exports = {
  development: dbOptions,
  test: dbOptions,
  production: dbOptions
}