require('dotenv').config();


const ssl = { ssl: { require: true, rejectUnauthorized: false } };

module.exports = {
  development: { use_env_variable: 'DATABASE_URL' },
  test: { use_env_variable: 'TEST_DATABASE_URL' },
  production: { use_env_variable: 'DATABASE_URL', dialectOptions: ssl },
};